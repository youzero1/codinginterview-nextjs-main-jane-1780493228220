import fs from 'fs';
import path from 'path';
import db from './db';

function initDatabase() {
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schema = fs.readFileSync(schemaPath, 'utf-8');

  db.exec(schema);

  console.log('Database initialized successfully. Products table created.');
}

initDatabase();
