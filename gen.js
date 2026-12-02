const fs = require('fs');
const html = fs.readFileSync(__dirname + '/web/index.html', 'utf8');
fs.writeFileSync(__dirname + '/appHtml.js', 'export default ' + JSON.stringify(html) + ';\n');
