import os
import urllib.request

files_to_download = [
    'images/mysql.webp',
    'images/typescript.webp',
    'images/javascript.webp',
    
    # Additional guesses for tech balls
    'images/react.webp',
    'images/nodejs.webp',
    'images/express.webp',
    'images/mongodb.webp',
    'images/threejs.webp',
    'images/tailwind.webp',
    'images/git.webp',
    'images/figma.webp',
    'images/blender.webp',
    'images/php.webp',
    'images/css.webp',
    'images/html.webp',

    'font/ClashDisplay.ttf',
    'assets/fendi-C1wq1ZxD.webp',
    'assets/exec-6Xzcbyiy.webp',
    'assets/gameHub-DC-oeVpq.webp',
    'assets/krstle-C3CGKKiT.webp',
    'assets/uniqlo-BsNYhl0V.webp',
    'assets/catNFT-BdYMhzfV.webp'
]

base_url = 'https://www.moncy.dev/'

for path in files_to_download:
    url = base_url + path
    local_path = os.path.join('/Users/prashant/piiio/portfolio', path)
    os.makedirs(os.path.dirname(local_path), exist_ok=True)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            with open(local_path, 'wb') as f:
                f.write(response.read())
            print(f"Downloaded {path}")
    except Exception as e:
        print(f"Failed to download {path}: {e}")
