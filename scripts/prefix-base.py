"""Prefija las rutas internas con BASE_PATH (por ejemplo /stretchiberiaes).

Solo para la dirección provisional de GitHub Pages (usuario.github.io/repositorio/).
Con el dominio propio (stretchiberia.es) BASE_PATH queda vacío y no se ejecuta.
"""
import os, re, sys, glob

base = os.environ.get('BASE_PATH', '').rstrip('/')
if not base:
    sys.exit(0)
dist = sys.argv[1] if len(sys.argv) > 1 else 'dist'

attr = re.compile(r'((?:href|src|poster|action)=")/(?!/)')
srcset = re.compile(r'(srcset=")([^"]*)"')
css_url = re.compile(r'url\((["\']?)/(?!/)')
refresh = re.compile(r'(content="\d+;\s*url=)/(?!/)')

def fix_srcset(m):
    parts = [p.strip() for p in m.group(2).split(',')]
    parts = [base + p if p.startswith('/') and not p.startswith('//') else p for p in parts]
    return m.group(1) + ', '.join(parts) + '"'

for f in glob.glob(f'{dist}/**/*.html', recursive=True) + glob.glob(f'{dist}/**/*.css', recursive=True):
    s = open(f, encoding='utf-8').read()
    s = attr.sub(lambda m: m.group(1) + base + '/', s)
    s = srcset.sub(fix_srcset, s)
    s = css_url.sub(lambda m: 'url(' + m.group(1) + base + '/', s)
    s = refresh.sub(lambda m: m.group(1) + base + '/', s)
    s = s.replace("startsWith('/en/')", f"startsWith('{base}/en/')")
    open(f, 'w', encoding='utf-8').write(s)
print('BASE_PATH aplicado:', base)
