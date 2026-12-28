"""Rebuild the committed art index and site timestamps using only repository data."""
import json, subprocess, tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as tmp:
    songs=Path(tmp)/'songs.json'
    subprocess.run(['node','-e',r"""
const fs=require('node:fs'), vm=require('node:vm')
const src=fs.readFileSync('index.html','utf8')
const start=src.indexOf('const SONGS = [')
const stop=src.indexOf('ClassicaReferenceSections.apply(SONGS',start)
if(start<0 || stop<=start) throw Error('Cannot locate SONGS source')
const data=vm.runInNewContext(src.slice(start,stop)+'\nJSON.stringify(SONGS)',{}, {timeout:5000})
fs.writeFileSync(process.argv[1],data)
""",str(songs)],check=True)
    ids=[s['id'] for s in json.loads(songs.read_text())]
    assert len(ids)==len(set(ids)) and len(ids)>=74
    assert 'index' not in ids
    assert set(ids)|{'index'}=={p.stem for p in Path('songs').glob('*.html')}
    subprocess.run(['python3','build-impressive-catalog.py',str(songs)],check=True)
date=json.loads(Path('site-update.json').read_text())['date']
subprocess.run(['python3','scripts/site-update-date.py','--date',date],check=True)
