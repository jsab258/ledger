// num.js - every number of the guns yard lives in guns.json; here it is read, in the browser and in Node alike.
const url = new URL('../guns.json', import.meta.url);
export const N = typeof process !== 'undefined' && process.versions?.node
  ? JSON.parse((await import('node:fs')).readFileSync(url, 'utf8'))
  : await (await fetch(url)).json();
