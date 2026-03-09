const fs = require('fs');
const path = require('path');

const files = [
    'index.html',
    'MoncyDevLogo.svg',
    'assets/index-O6j39CvE.js',
    'assets/index-CwkcJGIT.css'
];

files.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
        let content = fs.readFileSync(filePath, 'utf8');

        // Replacements
        // 1. Full name matching
        content = content.replace(/Moncy Yohannan/gi, match => {
            if (match === match.toUpperCase()) return 'PRASHANT';
            return 'Prashant'; // Standard case
        });

        // 2. First name matching
        // Carefully match "moncy" that is not part of some vital package name if possible,
        // but honestly for a portfolio it's best to overwrite them all. 
        // Specially considering logos, emails, and paths.
        content = content.replace(/moncy\.dev/gi, 'prashant.dev');
        content = content.replace(/connect@moncy\.dev/gi, 'connect@prashant.dev');
        content = content.replace(/MoncyDevLogo/g, 'PrashantDevLogo');

        content = content.replace(/moncy/gi, match => {
            // Don't replace class names or something that might break unless sure, but
            // with a person's name, it's often everywhere. We'll case-preserve.
            if (match === 'moncy') return 'prashant';
            if (match === 'Moncy') return 'Prashant';
            if (match === 'MONCY') return 'PRASHANT';
            if (match === 'mOncy') return 'prAshant'; // Unexpected, but just in case
            return 'Prashant';
        });

        // Also replace "Yohannan" leftovers
        content = content.replace(/Yohannan/gi, '');

        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`Replaced text in ${file}`);
    } else {
        console.error(`File not found: ${filePath}`);
    }
});

// Rename logo file if it exists
if (fs.existsSync(path.join(__dirname, 'MoncyDevLogo.svg'))) {
    fs.renameSync(
        path.join(__dirname, 'MoncyDevLogo.svg'),
        path.join(__dirname, 'PrashantDevLogo.svg')
    );
    console.log('Renamed SVG logo file');
}
