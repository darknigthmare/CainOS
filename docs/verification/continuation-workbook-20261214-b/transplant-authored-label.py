import sys,json,re,hashlib,copy
from pathlib import Path
from zipfile import ZipFile
import xml.etree.ElementTree as ET
source,donor,target,proof,expected=sys.argv[1:]
ns={'m':'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
sha=lambda b:hashlib.sha256(b).hexdigest()
with ZipFile(source) as a, ZipFile(donor) as d:
 original=a.read('xl/worksheets/sheet1.xml'); authored=d.read('xl/worksheets/sheet1.xml')
 old=ET.fromstring(original).find('.//m:c[@r="H14"]',ns); new=ET.fromstring(authored).find('.//m:c[@r="H14"]',ns)
 assert old is not None and new is not None and old.get('t')=='str' and new.get('t')=='str'
 assert old.find('m:f',ns) is None and new.find('m:f',ns) is None
 value=new.find('m:v',ns).text; assert value==expected
 pattern=rb'<(?:[A-Za-z0-9_]+:)?c\b[^>]*\br="H14"[^>]*>.*?</(?:[A-Za-z0-9_]+:)?c>'
 oldcell=re.findall(pattern,original); newcell=re.findall(pattern,authored); assert len(oldcell)==len(newcell)==1
 vpattern=rb'(<(?:[A-Za-z0-9_]+:)?v>)(.*?)(</(?:[A-Za-z0-9_]+:)?v>)'
 authoredvalue=re.search(vpattern,newcell[0]).group(2)
 replacement=re.sub(vpattern,lambda m:m.group(1)+authoredvalue+m.group(3),oldcell[0],count=1)
 changed=original.replace(oldcell[0],replacement,1); assert changed!=original
 updated=ET.fromstring(changed).find('.//m:c[@r="H14"]',ns)
 assert updated.attrib==old.attrib and updated.find('m:v',ns).text==value
 with ZipFile(target,'w') as out:
  for item in a.infolist():out.writestr(copy.copy(item),changed if item.filename=='xl/worksheets/sheet1.xml' else a.read(item.filename))
 with ZipFile(target) as b:
  assert a.namelist()==b.namelist(); differences=[n for n in a.namelist() if a.read(n)!=b.read(n)]
  assert differences==['xl/worksheets/sheet1.xml']
  assert b.read('xl/worksheets/sheet1.xml').replace(replacement,oldcell[0],1)==original
  records={n:sha(b.read(n)) for n in b.namelist()}
Path(proof).write_text(json.dumps({'status':'passed','method':'Single H14 value-node transplant from Artifact Tool donor; cell attributes retained. Every other ZIP member content byte-identical.', 'sourceSHA256':sha(Path(source).read_bytes()),'donorSHA256':sha(Path(donor).read_bytes()),'resultSHA256':sha(Path(target).read_bytes()),'changedMembers':differences,'unchangedMembers':len(records)-1,'memberSHA256':records,'cell':'Synthèse!H14','before':old.find('m:v',ns).text,'after':value},ensure_ascii=False,indent=2)+'\n')
