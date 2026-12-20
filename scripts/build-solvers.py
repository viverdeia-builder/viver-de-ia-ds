"""Gera o editor offline e o ZIP AI Solvers com os arquivos públicos do catálogo."""
from base64 import b64encode
from pathlib import Path
import json
from xml.etree import ElementTree as ET
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
assets = root / 'public' / 'ai-solvers'
fonts = root / 'src' / 'assets' / 'fonts'
editor = Path(__file__).with_name('solvers-modelos.html').read_text(encoding='utf-8')
tokens = json.loads((assets / 'tokens.json').read_text(encoding='utf-8'))
sources = ['tokens.json', 'guia.md', 'modelos.html']

def encoded(data):
    return b64encode(data).decode('ascii')

editor = editor.replace('{{LICENSE}}', (fonts / 'LICENSE.txt').read_text().replace('--', '—'))
editor = editor.replace('{{FONT}}', encoded((fonts / 'Geist-Variable.woff2').read_bytes()))
editor = editor.replace('{{BRAND}}', encoded((assets / 'ai-solvers.svg').read_bytes()))
ET.register_namespace('', 'http://www.w3.org/2000/svg')
for name in ['post', 'story', 'palco']:
    scene = ET.parse(assets / 'aplicacoes' / (name + '.svg')).getroot()
    title = scene.find("./*[@id='titulo']")
    if title is None:
        raise ValueError('Grupo de título ausente em ' + name)
    scene.remove(title)
    editor = editor.replace('{{' + name + '}}', encoded(ET.tostring(scene, encoding='utf-8')))
(assets / 'modelos.html').write_text(editor, encoding='utf-8')

for ext in ['.svg', '.png']:
    for base in tokens['logo']['minWidthPx']:
        for suffix in tokens['logo']['suffix'].values():
            sources.append(base + suffix + ext)
    for name in ['avatar', 'post', 'story', 'palco', 'fecho', 'linkedin', 'credito']:
        sources.append('aplicacoes/' + name + ext)

with ZipFile(assets / 'ai-solvers.zip', 'w') as pack:
    for name in sorted(sources):
        meta = ZipInfo('AI Solvers/' + name, date_time=(2000, 1, 1, 0, 0, 0))
        meta.external_attr = 0o644 << 16
        pack.writestr(meta, (assets / name).read_bytes(), compress_type=ZIP_DEFLATED)
print(f'AI Solvers · editor e kit com {len(sources)} arquivos')
