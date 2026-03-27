const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(f => {
    const p = path.join(dir, f);
    let content = fs.readFileSync(p, 'utf8');
    // Replace src="api.js" with src="api.js?v=2"
    content = content.replace(/src=["']api\.js["']/g, 'src="api.js?v=' + Date.now() + '"');
    fs.writeFileSync(p, content);
    console.log(`Updated ${f}`);
});
