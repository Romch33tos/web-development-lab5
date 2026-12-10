const fs = require('node:fs');
const path = require('node:path');

const seedPath = path.join(__dirname, 'db.seed.json');
const dbPath = path.join(__dirname, 'db.json');

fs.copyFileSync(seedPath, dbPath);
console.log('✅ db.json восстановлен из db.seed.json');
