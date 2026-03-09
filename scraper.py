import os
import re
import urllib.request
from urllib.parse import urljoin

base_url = 'https://www.moncy.dev/'
assets_dir = 'assets'
if not os.path.exists(assets_dir):
    os.makedirs(assets_dir)

downloaded = set()
to_download = set(['', 'MoncyDevLogo.svg', 'assets/index-O6j39CvE.js', 'assets/index-CwkcJGIT.css'])

# Regex to find paths like "assets/FileName-hash.ext" in JS and CSS
asset_pattern = re.compile(r'assets\/[a-zA-Z0-9_\-]+\.(js|css|woff2?|png|jpg|mp4|svg|glb|gltf|hdr)')

while to_download:
    path = to_download.pop()
    if path in downloaded:
        continue
    
    url = urljoin(base_url, path)
    if path == '':
        local_path = 'index.html'
    else:
        local_path = path

    print(f"Downloading {url} to {local_path}...")
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            content = response.read()
            with open(local_path, 'wb') as f:
                f.write(content)
            downloaded.add(path)
            
            # If text file, search for more assets
            if local_path.endswith(('.js', '.css', '.html')):
                try:
                    text = content.decode('utf-8')
                    matches = asset_pattern.findall(text)
                    # findall with groups returns the extension, so we need a different approach
                    for match in re.finditer(r'assets\/[a-zA-Z0-9_\-]+\.(js|css|woff2?|png|jpg|mp4|svg|glb|gltf|hdr)', text):
                        found_path = match.group(0)
                        if found_path not in downloaded and found_path not in to_download:
                            to_download.add(found_path)
                except UnicodeDecodeError:
                    pass
    except Exception as e:
        print(f"Failed to download {url}: {e}")

print(f"Downloaded {len(downloaded)} files.")
