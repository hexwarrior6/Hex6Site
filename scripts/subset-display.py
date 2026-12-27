"""Rebuild fonts/SiteDisplay-Subset.woff2 from Smiley Sans for the characters the pages use.

Smiley Sans has a Reserved Font Name, so the subset is renamed to "Site Display" (SIL OFL 1.1).
Run after adding display-font text to the pages:

    uv run --no-project --with fonttools --with brotli python scripts/subset-display.py [path/to/SmileySans-Oblique.ttf]

The source TTF defaults to a sibling Hex6VI checkout. Characters listed in fonts/display-extra.txt
are always kept (for text that only arrives at runtime, such as me/links.json).
"""
import sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parent.parent
src = Path(sys.argv[1]) if len(sys.argv) > 1 else root.parent / 'Hex6VI/assets/fonts/smiley-sans/SmileySans-Oblique.ttf'
out = root / 'fonts/SiteDisplay-Subset.woff2'

text = {chr(c) for c in range(0x20, 0x7F)}
for f in [*root.glob('*.html'), root / 'site.js', root / 'fonts/display-extra.txt']:
    if f.exists():
        text |= {ch for ch in f.read_text(encoding='utf-8') if ord(ch) > 0x7F}

font = TTFont(src)
have = set(font.getBestCmap())
keep = sorted(ord(ch) for ch in text if ord(ch) in have)
options = subset.Options()
options.flavor = 'woff2'
options.layout_features = ['*']
options.name_IDs = ['*']
options.name_languages = ['*']
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=keep)
subsetter.subset(font)

names = {1: 'Site Display', 3: 'Hex6Site:SiteDisplay-Subset', 4: 'Site Display', 6: 'SiteDisplay-Subset', 16: 'Site Display', 17: 'Regular'}
table = font['name']
for rec in list(table.names):
    if rec.nameID in names or rec.nameID in (16, 17):
        table.removeNames(nameID=rec.nameID)
for nid, value in names.items():
    table.setName(value, nid, 3, 1, 0x409)
    table.setName(value, nid, 1, 0, 0)
table.setName('Regular', 2, 3, 1, 0x409)
font.flavor = 'woff2'
font.save(out)
print(f'{out.relative_to(root)}: {len(keep)} code points, {out.stat().st_size} bytes')
