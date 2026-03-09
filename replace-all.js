const fs = require('fs');
const path = require('path');

function walkDir(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walkDir(file));
        } else {
            if (file.match(/\.(js|css|html|svg)$/)) {
                results.push(file);
            }
        }
    });
    return results;
}

const allFiles = walkDir(__dirname);
console.log(`Processing ${allFiles.length} files...`);

allFiles.forEach(filePath => {
    // Skip the script itself
    if (filePath === __filename || filePath.endsWith('replace.js')) return;

    let content = fs.readFileSync(filePath, 'utf8');
    let originalContent = content;

    // Replacements
    content = content.replace(/Moncy Yohannan/gi, match => {
        if (match === match.toUpperCase()) return 'PRASHANT';
        return 'Prashant';
    });

    content = content.replace(/moncy\.dev/gi, 'prashant.dev');
    content = content.replace(/connect@moncy\.dev/gi, 'connect@prashant.dev');
    content = content.replace(/MoncyDevLogo/g, 'PrashantDevLogo');

    content = content.replace(/moncy/gi, match => {
        if (match === 'moncy') return 'prashant';
        if (match === 'Moncy') return 'Prashant';
        if (match === 'MONCY') return 'PRASHANT';
        if (match === 'mOncy') return 'prAshant';
        return 'Prashant';
    });

    content = content.replace(/Yohannan/gi, '');

    if (content !== originalContent) {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Updated: ${path.basename(filePath)}`);
    }
});
