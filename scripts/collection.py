"""Build a self-contained reference picker. Only local image files are read."""
import argparse
import base64
import json
import re
from pathlib import Path
from urllib.parse import urlsplit


def require(valid, reason):
    if not valid:
        raise ValueError(reason)


def picture(folder, filename):
    path = (folder / filename).resolve(strict=True)
    require(path.is_relative_to(folder) and path.is_file(), 'Image outside collection')
    data = path.read_bytes()
    if data.startswith(b'\xff\xd8\xff'):
        mime = 'jpeg'
    elif data.startswith(b'\x89PNG\r\n\x1a\n'):
        mime = 'png'
    elif data.startswith(b'RIFF') and data[8:12] == b'WEBP':
        mime = 'webp'
    else:
        raise ValueError('Expected JPEG, PNG or WebP')
    return 'data:image/' + mime + ';base64,' + base64.b64encode(data).decode('ascii')


def named(rows, field):
    result = {}
    for row in rows:
        key = row[field]
        require(isinstance(key, str) and key.strip() and key not in result, 'Missing or duplicate ' + field)
        result[key] = row
    require(result, 'No entries for ' + field)
    return result


def compile_page(manifest):
    folder = manifest.resolve().parent
    doc = json.loads(manifest.read_text(encoding='utf-8'))
    require(re.fullmatch(r'[a-zA-Z0-9_.-]+', doc['collection']), 'Invalid collection ID')
    tasks = named(doc['tasks'], 'name')
    words = named(doc['words'], 'name')
    items = named(doc['items'], 'id')
    cross_medium = any(word.get('inspiration') for word in words.values())
    for row in items.values():
        for key in ('title', 'style', 'credit', 'kind', 'language', 'observation', 'source', 'file'):
            require(isinstance(row[key], str) and row[key].strip(), 'Missing ' + key)
        require(isinstance(row['task'], str) and row['task'].strip() and (cross_medium or row['task'] in tasks)
                and isinstance(row['moods'], list)
                and row['moods'] and set(row['moods']) <= words.keys(), 'Unknown medium or mood')
        if 'reasons' in row:
            reasons = row['reasons']
            require(isinstance(reasons, dict) and reasons.keys() <= set(row['moods']) and
                    all(isinstance(note, str) and note.strip() for note in reasons.values()),
                    'Observation must match a tagged mood')
        for key in ('source', 'imageSource', 'alsoSource'):
            if key in row:
                url = urlsplit(row[key])
                require(url.scheme == 'https' and url.hostname and not url.username, 'Use public HTTPS links')
        for key in ('file', 'also'):
            if key in row:
                row[key] = picture(folder, row[key])
    for task in tasks.values():
        first = task['first']
        require(isinstance(first, list) and first and len(first) == len(set(first)) and
                set(first) <= words.keys(), 'Invalid starting moods')
    for name, word in words.items():
        shared = word.get('inspiration', [])
        require(isinstance(shared, list) and len(shared) == len(set(shared)) and all(
            i in items and name in items[i]['moods'] for i in shared
        ), 'Invalid cross-medium references for ' + name)
        for scene, ids in word.get('order', {}).items():
            require(scene in tasks and isinstance(ids, list) and not set(shared).intersection(ids)
                    and len(ids) == len(set(ids)) and all(
                i in items and items[i]['task'] == scene and name in items[i]['moods'] for i in ids
            ), 'Invalid ordering for ' + name)
    template = Path(__file__).resolve().parents[1] / 'assets' / 'collection.html'
    payload = json.dumps(doc, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    return template.read_text(encoding='utf-8').replace('__COLLECTION_DATA__', payload)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('manifest', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    if args.output.suffix.lower() != '.html' or args.output.resolve() == args.manifest.resolve():
        parser.error('Choose a separate .html output file')
    args.output.write_text(compile_page(args.manifest), encoding='utf-8')
