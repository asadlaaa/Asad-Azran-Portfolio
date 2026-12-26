"""Keep open-source Google Fonts local, including their licenses."""
from pathlib import Path
from urllib.request import urlopen

out = Path(__file__).resolve().parents[1] / 'public' / 'fonts'
out.mkdir(parents=True, exist_ok=True)
sources = {
    'instrument-serif.ttf': 'https://fonts.gstatic.com/s/instrumentserif/v5/jizBRFtNs2ka5fXjeivQ4LroWlx-2zI.ttf',
    'instrument-serif-italic.ttf': 'https://fonts.gstatic.com/s/instrumentserif/v5/jizHRFtNs2ka5fXjeivQ4LroWlx-6zATiw.ttf',
    'dm-sans-regular.ttf': 'https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAopxhTg.ttf',
    'dm-sans-semibold.ttf': 'https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAfJthTg.ttf',
    'instrument-serif-OFL.txt': 'https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/OFL.txt',
    'dm-sans-OFL.txt': 'https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/OFL.txt',
}
for name, url in sources.items():
    with urlopen(url, timeout=30) as response:
        (out / name).write_bytes(response.read())
    print(f'Downloaded {name}')
