const express = require('express');
const mysql = require('mysql2');
const app = express();
const PORT = 3000;

// Create a MySQL connection pool
const pool = mysql.createPool({
  host: 'localhost',   // MySQL server host
  user: 'root',         // MySQL user
  password: 'root', // MySQL password
  database: 'social',  // MySQL database name
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});


//middleware 
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/users', (req, res) => {
  const sql = 'SELECT * FROM users';
  
  pool.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching users:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    
    res.status(200).json(results);
  });
});

app.post('/create-user', (req, res) => {
  const { name, email, age } = req.body;
  const sql = 'INSERT INTO users (name, email, age) VALUES (?, ?, ?)';

  pool.query(sql, [name, email, age], (err, result) => {
    if (err) {
      console.error('Error inserting user:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    
    res.status(201).json({ id: result.insertId, message: `User ${name} created successfully` });
  });
});

app.put('/update-user/:id', (req, res) => {
  const userId = req.params.id;
  const { name, email, age } = req.body;
  const sql = 'UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?';
  pool.query(sql, [name, email, age, userId], (err, result) => {
    if (err) {
      console.error('Error updating user:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.status(200).json({ message: 'User updated successfully' });
  });
});

app.get('/', (req, res) => {
  res.send('Welcome to our API!');
});

app.use(express.json());

app.post('/create-user', (req,res) => {
    const userData = req.body;

    res.status(201).json({message: 'User created successfully', userData});
});

app.get('/hello', (req, res) => {
    res.status(201).json({message: "Hello"});
});

app.post('/data', (req, res) => {
    console.log(req.body);
    res.json(req.body);
});

app.get('/profile', (req, res) => {
    res.status(201).json({
        name: "John",
        role:"user",
        favSong:"Nightfever"});
    });

    app.post('/secret-data', (req, res) => {
    const uerData = req.body;
    res.status(201).json({message: 'User created successfully', userData});
});
//delete
app.delete('/delete-user/:id', (req,res) => {
  const userId = req.params.id;

  const sql = 'DELETE FROM users WHERE id = ?';
  pool.query(sql, [userId], (err,result) => {
    if (err) {
      console.error('Error deleting user:', err.message);
      return res.status(500).json({ error: 'Database error' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ message: 'User deleted successfully'});
  });

  res.json ({message: `User ${userId} deleted`})
});

//error handler
app.use((err,req,res,next) => {
  console.error('Error:', err.stack);
  res.status(500).json({error:'Internal Server Error'});
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});