const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db=require('../config/db');
require('dotenv').config();

exports.register = (req, res) => {
  const { name, email, password, phone, role, department, profile_picture } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 10);

  const sql = `
    INSERT INTO users (name, email, password, phone, role, department, profile_picture, is_email_verified)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      email,
      hashedPassword,
      phone,
      role || 'faculty', // default role
      department || null, // nullable
      profile_picture || null, // nullable
      0 // is_email_verified default 0
    ],
    (err, result) => {
      if (err) {
        console.error('Error inserting user:', err);
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ message: 'Email already registered' });
        }
        return res.status(500).json({ message: 'Registration failed', error: err });
      }
      res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    }
  );
};

  exports.login = (req, res) => {
    const { email, password } = req.body;
  
    const sql = "SELECT * FROM users WHERE email = ?";
    db.query(sql, [email], (err, results) => {
      if (err) return res.status(500).send('Login failed');
      if (results.length === 0) return res.status(401).send('User not found');
  
      const user = results[0];
  
      const isMatch = bcrypt.compareSync(password, user.password);
      if (!isMatch) return res.status(401).send('Invalid credentials');
  
      const token = jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role
      }, process.env.JWT_SECRET, { expiresIn: '1h' });
  
      res.json({
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          is_email_verified: user.is_email_verified
        }
      });
    });
  };
  

exports.protectedRoute = (req, res) => {
  res.send('This is a protected route!');
};
