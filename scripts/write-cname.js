const fs = require('fs');
const path = require('path');

const domain = 'paint.sdisk.us';
const outputPath = path.resolve(__dirname, '..', 'playground', 'CNAME');

fs.writeFileSync(outputPath, `${domain}\n`);
console.log(`Wrote CNAME file to ${outputPath} with domain ${domain}`);
