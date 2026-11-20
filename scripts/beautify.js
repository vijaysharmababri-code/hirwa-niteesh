const fs = require('fs');

const js = fs.readFileSync('scraped_assets/index.js', 'utf8');
const appCode = js.slice(305000);

// Basic indentation formatter
function simpleFormat(code) {
  let indent = 0;
  let out = '';
  let inString = false;
  let stringChar = '';
  
  for (let i = 0; i < code.length; i++) {
    const c = code[i];
    const prev = code[i-1];
    
    if (inString) {
      out += c;
      if (c === stringChar && prev !== '\\') {
        inString = false;
      }
      continue;
    }
    
    if (c === '"' || c === "'" || c === '`') {
      inString = true;
      stringChar = c;
      out += c;
      continue;
    }
    
    if (c === '{' || c === '[') {
      indent++;
      out += c + '\n' + '  '.repeat(indent);
    } else if (c === '}' || c === ']') {
      indent = Math.max(0, indent - 1);
      out += '\n' + '  '.repeat(indent) + c;
    } else if (c === ';') {
      out += ';\n' + '  '.repeat(indent);
    } else if (c === ',') {
      out += ',\n' + '  '.repeat(indent);
    } else {
      out += c;
    }
  }
  return out;
}

fs.writeFileSync('scraped_assets/app_code_beautified.js', simpleFormat(appCode));
console.log('Saved scraped_assets/app_code_beautified.js');
