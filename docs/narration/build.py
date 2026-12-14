import pathlib,re,zipfile
d=pathlib.Path(__file__).parent; V='v1.0_2026-12-14'
parts=re.split(r'^=== (\S+)\n',(d/'forras.txt').read_text(),flags=re.M)[1:]
blocks=[(n,t.strip()+'\n') for n,t in zip(parts[::2],parts[1::2])]
assert len(blocks)==16 and all(len(t)<=5000 for _,t in blocks)
with zipfile.ZipFile(d/f'narracio_{V}.zip','w',zipfile.ZIP_DEFLATED) as z:
    for n,t in blocks: z.writestr(f'{n}.txt',t)
allt=''.join(f'\n########## {n}.mp3  ({len(t)} karakter) ##########\n\n{t}' for n,t in blocks)
(d/f'narracio_{V}.txt').write_text(f'MI és DevOps alapok – narrációs szövegek, {V}\nBlokkonként egy hangfájl; a ##### sort ne olvastassa fel.\n'+allt)
for n,t in blocks: print(n,len(t))
print('össz',sum(len(t) for _,t in blocks))
