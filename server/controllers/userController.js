
const db= require('../config/db');
// Get all users
exports.getAllUsers = (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(results);
    });
  };
  
  // Get user by ID
  exports.getUserById = (req, res) => {
    const { id } = req.params;
    db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {
      if (err) return res.status(500).json({ error: 'Database error' });
      res.json(results[0] || {});
    });
  };
  
 // Create new user
exports.createUser = (req, res) => {
  const { name, email, password, phone, role, department, profile_picture } = req.body;

  const user = {
    name,
    email,
    password,
    phone,
    role: role || 'faculty', // default role is faculty if not provided
    department: department || null,
    profile_picture: profile_picture || null,
    is_email_verified: 0, // By default email is not verified
  };

  db.query('INSERT INTO users SET ?', user, (err, result) => {
    if (err) {
      console.error('Error inserting user:', err);
      return res.status(500).json({ error: 'Insert failed', details: err });
    }
    res.status(201).json({ message: 'User created', userId: result.insertId });
  });
};

  // Update user
  exports.updateUser = (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    db.query('UPDATE users SET ? WHERE id = ?', [updates, id], (err) => {
      if (err) return res.status(500).json({ error: 'Update failed' });
      res.json({ message: 'User updated' });
    });
  };
  
  // Delete user
  exports.deleteUser = (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM users WHERE id = ?', [id], (err) => {
      if (err) return res.status(500).json({ error: 'Delete failed' });
      res.json({ message: 'User deleted' });
    });
  };

  // Update only the role of a user
exports.updateUserRole = (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!role) {
    return res.status(400).json({ error: 'Role is required' });
  }

  const validRoles = ['faculty', 'admin', 'exam_duty_officer'];
  if (!validRoles.includes(role)) {
    return res.status(400).json({ error: 'Invalid role' });
  }

  db.query('UPDATE users SET role = ? WHERE id = ?', [role, id], (err, result) => {
    if (err) {
      console.error('Error updating role:', err);
      return res.status(500).json({ error: 'Role update failed' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'Role updated successfully' });
  });
};
