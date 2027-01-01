"""Bounded native transport of cells authored by Artifact Tool for continuation C.

This is not a spreadsheet authoring engine. `project` reads the existing XLSX
and emits only the formula inputs and existing styles needed by Artifact Tool.
`assemble` transports its exported cells and extends native table structures.
It refuses to invent cell contents, formulas or styles. All other ZIP members
are copied byte-for-byte, and all affected cell identities are checked.
"""
import argparse
import copy
import hashlib
import json
import posixpath
import re
import tempfile
from pathlib import Path
from types import ModuleType
from zipfile import ZipFile
import xml.etree.ElementTree as ET

MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PKG = "http://schemas.openxmlformats.org/package/2006/relationships"
CT = "http://schemas.openxmlformats.org/package/2006/content-types"
NS = {"m": MAIN}
ET.register_namespace("x", MAIN)
ET.register_namespace("r", REL)
q = lambda tag: "{" + MAIN + "}" + tag
digest = lambda data: hashlib.sha256(data).hexdigest()


def require(value, message):
    if not value:
        raise ValueError(message)


def inspector(root):
    source = (root / "scripts/inspect-combat-workbook-native.py").read_text()
    needle = 'children(wb, ["sheets"])'
    require(needle in source, "Historical read-only inspector changed")
    module = ModuleType("continuation_native_inspector")
    exec(compile(source.replace(needle, 'children(wb, ["sheets", "calcPr"])'),
                 "read-only-inspector-with-calcPr-adapter", "exec"), module.__dict__)
    return module


def snapshot(api, filename):
    with tempfile.TemporaryDirectory(prefix="encore-c-native-") as temp:
        manifest = api.extract(filename, temp)
        sheets = {item["name"]: json.loads((Path(temp) / item["file"]).read_text())
                  for item in manifest["sheets"]}
    return manifest, sheets


def col(number):
    result = ""
    while number:
        number, residue = divmod(number - 1, 26)
        result = chr(65 + residue) + result
    return result


def project(args, api):
    manifest, sheets = snapshot(api, args.baseline)
    formulas = [cell for cell in sheets["Synthèse"]["cells"] if cell[4]]
    require(len(formulas) == 42, "Exactly 42 historical active formulas required")
    dependencies = set()
    pattern = re.compile(r"'([^']+)'!\$?([A-Z]+)\$?(\d+):\$?([A-Z]+)\$?(\d+)")
    for cell in formulas:
        for name, left, first, right, last in pattern.findall(cell[4]):
            require(left == right, "Unexpected multi-column formula dependency")
            dependencies.add((name, left, int(first), int(last)))
    output = {"schema": "encore-continuation-c-artifact-projection-input/v1",
              "baselineSHA256": manifest["sha256"], "baselineCells": sum(s["cells"] for s in manifest["sheets"]),
              "styles": manifest["styles"], "sheets": [], "dependencyRanges": [],
              "formulaCount": len(formulas)}
    cells_by_name = {name: {(c[0], c[1]): c for c in sheet["cells"]} for name, sheet in sheets.items()}
    for entry in manifest["sheets"]:
        name = entry["name"]
        sheet = sheets[name]
        styled_rows = set()
        if name == "Synthèse":
            styled_rows.update(cell[0] for cell in sheet["cells"])
        elif name in ("Production", "Arènes", "QA"):
            styled_rows.update((5, max(c[0] for c in sheet["cells"])))
        elif name == "Références":
            styled_rows.update((5, 6, max(c[0] for c in sheet["cells"])))
        styled = [c for c in sheet["cells"] if c[0] in styled_rows]
        columns = []
        for dep_name, letter, first, last in sorted(dependencies):
            if dep_name != name:
                continue
            number = api.position(letter + "1")[1]
            values = [[cells_by_name[name].get((r, number), [None, None, None, None])[3]]
                      for r in range(first, last + 1)]
            columns.append({"range": f"{letter}{first}:{letter}{last}", "values": values})
            output["dependencyRanges"].append({"sheet": name, "range": columns[-1]["range"], "cells": len(values)})
        output["sheets"].append({"name": name, "columns": columns, "styledCells": styled,
                                  "widths": sheet["widths"], "heights": {str(r): sheet["heights"][str(r)] for r in styled_rows if str(r) in sheet["heights"]},
                                  "gridLines": sheet["gridLines"], "freeze": sheet["freeze"], "tabColor": sheet["tabColor"]})
    output["dependencyCellCount"] = sum(item["cells"] for item in output["dependencyRanges"])
    Path(args.output).write_text(json.dumps(output, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(json.dumps({"status": "projection-input-ready", "baselineCells": output["baselineCells"],
                      "formulaCount": output["formulaCount"], "dependencyCellCount": output["dependencyCellCount"], "output": args.output}))


def workbook_parts(z, api):
    wb = ET.fromstring(z.read("xl/workbook.xml"))
    rels = api.relationships(z, "xl/workbook.xml")
    return {s.get("name"): rels[s.get("{" + REL + "}id")]["file"] for s in wb.find(q("sheets"))}


def indexed_strings(z):
    return ["".join(node.itertext()) for node in ET.fromstring(z.read("xl/sharedStrings.xml"))] if "xl/sharedStrings.xml" in z.namelist() else []


def to_inline(cell, strings):
    """Equivalent OOXML encoding; values remain exactly those exported by Artifact Tool."""
    if cell.get("t") != "s":
        return
    v = cell.find(q("v"))
    text = strings[int(v.text)]
    if cell.find(q("f")) is not None:
        cell.set("t", "str")
        v.text = text
    else:
        cell.set("t", "inlineStr")
        cell.remove(v)
        inline = ET.SubElement(cell, q("is"))
        node = ET.SubElement(inline, q("t"))
        node.set("{http://www.w3.org/XML/1998/namespace}space", "preserve")
        node.text = text


def xml(node):
    return ET.tostring(node, encoding="UTF-8", xml_declaration=True)


def assemble(args, api):
    state = json.loads(Path(args.state).read_text())
    original_manifest, original_sheets = snapshot(api, args.baseline)
    donor_manifest, donor_sheets = snapshot(api, args.donor)
    require(state["inputWorkbookSHA256"] == original_manifest["sha256"], "Baseline changed")
    require(donor_manifest["sha256"] == state["artifactProjectionSHA256"], "Artifact donor changed")
    require([s["name"] for s in original_manifest["sheets"]] == [s["name"] for s in donor_manifest["sheets"]], "Donor sheet names/order changed")
    style_map = {}
    for number, style in enumerate(donor_manifest["styles"]):
        if style in original_manifest["styles"]:
            style_map[number] = original_manifest["styles"].index(style)
    transported = {}
    changed = {}
    with ZipFile(args.baseline) as baseline, ZipFile(args.donor) as donor:
        originals = {name: baseline.read(name) for name in baseline.namelist()}
        bparts, dparts = workbook_parts(baseline, api), workbook_parts(donor, api)
        strings = indexed_strings(donor)
        _, bdxf = api.style_catalog(ET.fromstring(originals["xl/styles.xml"]))
        _, ddxf = api.style_catalog(ET.fromstring(donor.read("xl/styles.xml")))
        dxf_map = {}
        for number, value in enumerate(ddxf):
            require(value in bdxf, "New conditional-format style not present in preserved baseline")
            dxf_map[number] = bdxf.index(value)
        table_numbers = [int(re.fullmatch(r"xl/tables/table(\d+)\.xml", name)[1]) for name in originals if re.fullmatch(r"xl/tables/table(\d+)\.xml", name)]
        new_table_number = max(table_numbers) + 1
        new_table_file = f"xl/tables/table{new_table_number}.xml"
        for name in ("Synthèse", "Production", "Arènes", "QA", "Références"):
            part = bparts[name]
            tree = ET.fromstring(originals[part])
            source = ET.fromstring(donor.read(dparts[name]))
            sheet_data, source_data = tree.find(q("sheetData")), source.find(q("sheetData"))
            target_cells = {c.get("r"): c for c in sheet_data.iter(q("c"))}
            source_cells = {c.get("r"): c for c in source_data.iter(q("c"))}
            transported[name] = []
            if name == "Synthèse":
                selected = {c.get("r") for c in source_data.iter(q("c")) if c.find(q("f")) is not None}
                selected.update(col(change["column"]) + str(change["row"]) for change in state["allowedChanges"])
                require(sum(c.find(q("f")) is not None for c in source_cells.values()) == 42, "Donor must retain all formulas")
                for address in sorted(selected):
                    incoming, prior = copy.deepcopy(source_cells[address]), target_cells[address]
                    to_inline(incoming, strings)
                    # Preserve every existing cell's original style ID.
                    if prior.get("s") is None:
                        incoming.attrib.pop("s", None)
                    else:
                        incoming.set("s", prior.get("s"))
                    row = sheet_data.find(f"m:row[@r='{api.position(address)[0]}']", NS)
                    index = list(row).index(prior)
                    row.remove(prior)
                    row.insert(index, incoming)
                    transported[name].append(address)
            else:
                addition = state["appended"][name]
                first = addition.get("headerRow", addition["before"] + 6)
                last = addition["after"] + 5 if name != "Références" else addition["firstRow"] + addition["rows"] - 1
                for source_row in source_data.findall("m:row", NS):
                    r = int(source_row.get("r"))
                    if not first <= r <= last:
                        continue
                    require(sheet_data.find(f"m:row[@r='{r}']", NS) is None, "Refusing to overwrite historical rows")
                    row = copy.deepcopy(source_row)
                    for cell in row:
                        sid = int(cell.get("s", "0"))
                        require(sid in style_map, f"Artifact style absent from baseline at {name}!{cell.get('r')}: {donor_manifest['styles'][sid]}")
                        cell.set("s", str(style_map[sid]))
                        to_inline(cell, strings)
                        transported[name].append(cell.get("r"))
                    sheet_data.append(row)
                require(len([row for row in sheet_data if first <= int(row.get("r")) <= last]) == last - first + 1, "Missing authored row")
                dimension = tree.find(q("dimension"))
                width = 20 if name == "Arènes" else 10 if name == "Production" else 9 if name == "QA" else 5
                # The retained exporter omits this optional element. Preserve
                # that omission rather than synthesizing unused metadata.
                if dimension is not None:
                    dimension.set("ref", f"A1:{col(width)}{last}")
                if name in state["appendedControls"]:
                    # New controls are exported by Artifact Tool; only native IDs/priorities are remapped.
                    priority = max([int(r.get("priority")) for r in tree.findall("m:conditionalFormatting/m:cfRule", NS)] or [0])
                    anchor = next((i for i, n in enumerate(tree) if api.local(n.tag) in ("dataValidations", "pageMargins", "tableParts")), len(tree))
                    for group in source.findall("m:conditionalFormatting", NS):
                        incoming = copy.deepcopy(group)
                        for rule in incoming:
                            priority += 1
                            rule.set("priority", str(priority))
                            rule.set("dxfId", str(dxf_map[int(rule.get("dxfId"))]))
                        tree.insert(anchor, incoming)
                        anchor += 1
                    validations = tree.find(q("dataValidations"))
                    source_validations = source.find(q("dataValidations"))
                    require(validations is not None and source_validations is not None, "Expected baseline and new validations")
                    for validation in source_validations:
                        validations.append(copy.deepcopy(validation))
                    validations.set("count", str(len(validations)))
                if name != "Références":
                    rels = api.relationships(baseline, part)
                    for table_part in tree.findall("m:tableParts/m:tablePart", NS):
                        filename = rels[table_part.get("{" + REL + "}id")]["file"]
                        table = ET.fromstring(originals[filename])
                        table.set("ref", re.sub(r"\d+$", str(last), table.get("ref")))
                        table.find(q("autoFilter")).set("ref", table.get("ref"))
                        changed[filename] = xml(table)
                else:
                    donor_rels = api.relationships(donor, dparts[name])
                    refs = source.findall("m:tableParts/m:tablePart", NS)
                    require(len(refs) == 1, "Donor must contain only the new source table")
                    exported = ET.fromstring(donor.read(donor_rels[refs[0].get("{" + REL + "}id")]["file"]))
                    require(exported.get("name") == addition["tableName"] and exported.get("ref") == addition["tableAddress"], "Wrong source table")
                    exported.set("id", str(new_table_number))
                    changed[new_table_file] = xml(exported)
                    relationship_file = posixpath.join(posixpath.dirname(part), "_rels", posixpath.basename(part) + ".rels")
                    relationships = ET.fromstring(originals[relationship_file])
                    rid = "rIdContinuation20261214C"
                    require(all(item.get("Id") != rid for item in relationships), "New relationship ID collides")
                    ET.SubElement(relationships, "{" + PKG + "}Relationship", {"Id": rid, "Type": REL + "/table", "Target": "../tables/" + posixpath.basename(new_table_file)})
                    changed[relationship_file] = xml(relationships)
                    parts = tree.find(q("tableParts"))
                    ET.SubElement(parts, q("tablePart"), {"{" + REL + "}id": rid})
                    parts.set("count", str(len(parts)))
            changed[part] = xml(tree)
        content_types = ET.fromstring(originals["[Content_Types].xml"])
        ET.SubElement(content_types, "{" + CT + "}Override", {"PartName": "/" + new_table_file, "ContentType": "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml"})
        changed["[Content_Types].xml"] = xml(content_types)
        with ZipFile(args.output, "w") as destination:
            for entry in baseline.infolist():
                destination.writestr(entry, changed.get(entry.filename, originals[entry.filename]))
            destination.writestr(new_table_file, changed[new_table_file])
    final_manifest, final_sheets = snapshot(api, args.output)
    identity_count = 0
    for name, addresses in transported.items():
        expected = {(c[0], c[1]): c for c in donor_sheets[name]["cells"]}
        final = {(c[0], c[1]): c for c in final_sheets[name]["cells"]}
        for address in addresses:
            at = api.position(address)
            e, f = expected[at], final[at]
            require(e[2:5] == f[2:5], f"Artifact→final value/formula mismatch {name}!{address}")
            require(donor_manifest["styles"][e[5]] == final_manifest["styles"][f[5]], f"Artifact→final effective style mismatch {name}!{address}")
            identity_count += 1
    dependency_cells = 0
    projection = json.loads(Path(args.projection_input).read_text())
    for dep in projection["dependencyRanges"]:
        name = dep["sheet"]
        start, end = [api.position(a) for a in dep["range"].split(":")]
        expected = {(c[0], c[1]): c for c in donor_sheets[name]["cells"]}
        final = {(c[0], c[1]): c for c in final_sheets[name]["cells"]}
        for row in range(start[0], end[0] + 1):
            at = (row, start[1])
            require(expected.get(at, [None] * 5)[2:5] == final.get(at, [None] * 5)[2:5], f"Dependency mismatch {name}!{col(at[1])}{row}")
            dependency_cells += 1
    with ZipFile(args.output) as final:
        identical = [name for name, content in originals.items() if final.read(name) == content]
        changed_existing = [name for name in originals if name not in identical]
        require(set(changed_existing) == set(changed) - {new_table_file}, "Unexpected member changed or expected patch absent")
        require(len(final.namelist()) == len(originals) + 1, "Unexpected ZIP member count")
        require(final.read("xl/styles.xml") == originals["xl/styles.xml"], "Historical style catalog must remain byte-identical")
        require(final.read("xl/workbook.xml") == originals["xl/workbook.xml"], "Sheet order and calculation settings must remain byte-identical")
    result = {"schema": "encore-continuation-c-native-transport/v1", "status": "passed", "baselineSHA256": original_manifest["sha256"],
              "artifactProjectionSHA256": donor_manifest["sha256"], "workbookSHA256": final_manifest["sha256"],
              "artifactToFinalCellsCompared": identity_count, "formulaDependencyCellsCompared": dependency_cells,
              "formulasTransported": 42, "sheetCount": len(final_manifest["sheets"]),
              "byteIdenticalMembers": identical, "changedExistingMembers": changed_existing, "addedMembers": [new_table_file],
              "transportedAddresses": transported, "authoring": "All cell values, formulas, styles, new controls and new source table authored/exported by Artifact Tool. Standard-library XML only transports those exports and extends native structures; no historical sheets rebuilt.",
              "finalFullReimportPerformed": False}
    Path(args.receipt).write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
    print(json.dumps({key: value for key, value in result.items() if key not in ("transportedAddresses", "byteIdenticalMembers")}))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo-root", required=True)
    modes = parser.add_subparsers(dest="mode", required=True)
    p = modes.add_parser("project")
    p.add_argument("--baseline", required=True); p.add_argument("--output", required=True)
    p = modes.add_parser("assemble")
    for arg in ("baseline", "donor", "state", "projection-input", "output", "receipt"):
        p.add_argument("--" + arg, required=True)
    args = parser.parse_args()
    api = inspector(Path(args.repo_root))
    (project if args.mode == "project" else assemble)(args, api)
