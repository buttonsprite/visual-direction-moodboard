"""Turn a JSON selection of local reference images into one portable HTML gallery."""
import argparse
import base64
import hashlib
import json
from pathlib import Path
from urllib.parse import urlsplit

FORMATS = {'.jpg': 'jpeg', '.jpeg': 'jpeg', '.png': 'png', '.webp': 'webp'}
ROOT = Path(__file__).resolve().parent.parent

def make(manifest, output):
    data = json.loads(manifest.read_text(encoding='utf-8'))
    def check(value):
        pair = [value] * 2 if isinstance(value, str) else value
        if not isinstance(pair, list) or len(pair) != 2 or not all(isinstance(v,str) and v.strip() for v in pair):
            raise ValueError('Expected text or [English, Chinese] text')
        return pair

    if not data['images']:
        raise ValueError('Include at least one image')
    result = {'title': check(data['title']), 'brief': check(data['brief']), 'images': []}
    for i, item in enumerate(data['images'], 1):
        src = urlsplit(item['source'])
        if src.scheme != 'https' or not src.hostname or src.username or src.password:
            raise ValueError('Use an HTTPS public source URL')
        path = (manifest.parent / item['file']).resolve()
        if manifest.parent.resolve() not in path.parents or path.suffix.lower() not in FORMATS:
            raise ValueError('Images must be local JPEG, PNG or WebP files under the manifest folder')
        if output.resolve() in (manifest.resolve(), path):
            raise ValueError('Output must be a separate HTML file')
        image = path.read_bytes()
        if not image:
            raise ValueError('Image is empty')
        kind = FORMATS[path.suffix.lower()]
        img = 'data:image/'+kind+';base64,'+base64.b64encode(image).decode()
        result['images'].append({'id':str(item.get('id',f'{i:02}')), 'image':img,
            'credit':check(item['credit']), 'caption':check(item['caption']), 'source':item['source']})
    if len(set(x['id'] for x in result['images'])) != len(result['images']):
        raise ValueError('Image IDs must be unique')
    if output.suffix.lower() != '.html':
        raise ValueError('Output must end in .html')
    payload = json.dumps(result,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')
    key = hashlib.sha256(payload.encode()).hexdigest()[:20]
    template = (ROOT/'assets/gallery.html').read_text(encoding='utf-8')
    html = template.replace('__BOARD_KEY__',key).replace('__BOARD_DATA__', payload)
    output.write_text(html,encoding='utf-8')

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('manifest',type=Path)
    parser.add_argument('output',type=Path)
    args = parser.parse_args()
    make(args.manifest,args.output)
