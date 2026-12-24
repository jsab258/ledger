// chase.html: five recorded chases with a time bar. node test/record.mjs && node test/build5.mjs
import fs from 'node:fs'; const h = fs.readFileSync('test/five.html', 'utf8').replace('/*DATA*/', () => fs.readFileSync('data/five.json', 'utf8').replace(/</g, '\\u003c')); fs.writeFileSync('chase.html', h); console.log('chase.html', (h.length / 1024).toFixed(0), 'KB');
