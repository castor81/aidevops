#!/usr/bin/env python3
"""SCORM 1.2 csomag (ILIAS) készítése: dist/aidevops_SCORM12_<verzió>_<dátum>.zip"""
import pathlib, re, zipfile
root = pathlib.Path(__file__).resolve().parent.parent
meta = (root / 'js/course.js').read_text(encoding='utf-8')
ver = re.search(r"version: '([^']+)'", meta)[1]
date = re.search(r"date: '([^']+)'", meta)[1]
files = ['index.html'] + sorted(p.relative_to(root).as_posix() for d in ('css', 'js', 'content', 'assets') for p in (root / d).rglob('*') if p.is_file())
manifest = f'''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="NKE_AIDEVOPS" version="{ver[1:]}" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="ORG"><organization identifier="ORG"><title>MI és DevOps alapok</title>
    <item identifier="ITEM" identifierref="RES"><title>MI és DevOps alapok {ver}</title></item>
  </organization></organizations>
  <resources><resource identifier="RES" type="webcontent" adlcp:scormtype="sco" href="index.html">
{chr(10).join(f'    <file href="{f}"/>' for f in files)}
  </resource></resources>
</manifest>
'''
out = root / 'dist' / f'aidevops_SCORM12_{ver}_{date}.zip'
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    z.writestr('imsmanifest.xml', manifest)
    for f in files:
        if f == 'js/mode.js':
            z.writestr(f, 'window.SCORM_BUILD = true;\n')
        else:
            z.write(root / f, f)
print(out)
