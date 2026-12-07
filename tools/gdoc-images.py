# Extract image sequence with preceding text from a Google Docs read_doc JSON dump.
import json,sys,subprocess,hashlib,os
src,name,outdir=sys.argv[1],sys.argv[2],sys.argv[3]
d=json.load(open(src))['content']
os.makedirs(outdir,exist_ok=True)
seq=[];buf=''
tab=d['tabs'][0]['documentTab']; objs=tab['inlineObjects']
for el in tab['body']['content']:
  p=el.get('paragraph')
  if not p: continue
  for e in p['elements']:
    if 'textRun' in e: buf+=e['textRun']['content']
    elif 'inlineObjectElement' in e:
      oid=e['inlineObjectElement']['inlineObjectId']
      uri=objs[oid]['inlineObjectProperties']['embeddedObject']['imageProperties']['contentUri']
      fn=f"{name}-{len(seq):02d}.png"
      r=subprocess.run(['curl','-sfL','-o',os.path.join(outdir,fn),uri])
      seq.append({'file':fn,'before':buf[-400:],'ok':r.returncode==0})
      buf=''
json.dump(seq,open(os.path.join(outdir,name+'.json'),'w'),indent=1)
print(name,len(seq),'images',sum(s['ok'] for s in seq),'downloaded')
