const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'madhu',    
  database: 'mm' 
});

db.connect((err) => {
  if (err) {
    console.log('DB connection error', err);
    return;
  }
  console.log('DB connected');
});

module.exports = db;