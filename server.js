const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2');
const nodemon = require('nodemon');
const app = express();
const port = 5000;  
app.use(cors());
app.use(express.json());
// mysql connection configuration
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: '', 
  database: 'employee_db'
});
// connect to mysql
db.connect((err) => {
  if (err) {
    console.error('MySQL Connection Error:', err.message);
  } else {
    console.log('Connected to MySQL Database successfully!');
  }
});
//API Routes to add employee
app.post('/api/employees', (req, res) => {
  console.log('Received POST data:', req.body);

  const { number, first_name, last_name, address, department, position, gender, telephone, hired_date } = req.body;

  const query = 'INSERT INTO employees (number, first_name, last_name, address, department, position, gender, telephone, hired_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';

  db.query(query, [number, first_name, last_name, address || null, department, position, gender, telephone, hired_date], (err, result) => {
    if (err) {
      console.error("MySQL Error:", err);
      console.error("Error code:", err.code);
      return res.status(500).json({ error: err.message, code: err.code });
    }

    console.log("Query result:", result);
    console.log("Rows affected:", result.affectedRows);

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: 'Insert failed: No rows affected (possible duplicate number or constraint)' });
    }

    res.status(201).json({ 
      message: 'Employee added successfully', 
      id: result.insertId,
      affectedRows: result.affectedRows 
    });
    app.get('/api/employees', (req,res)=>{
      //SELECT * FROM employees
      const sql = 'SELECT * FROM employees';
      db.query(sql, (err, results)=>{
        if(err){
          console.error("MySQL Error:", err);
          return res.status(500).json({ error: err.message });
        }
    })
  });
});
// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
});