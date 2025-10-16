const express = require('express');
const router = express.Router();
const schoolController = require('../controllers/schoolController');
const studentController = require('../controllers/studentController');
const db = require('../db');

router.get('/', (req, res) => {
  res.render('login', { error: null });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const sql = 'SELECT * FROM admin WHERE email = ? AND password = ?';

  db.query(sql, [email, password], (err, results) => {
    if (err) throw err;
    if (results.length > 0) {
      req.session.loggedin = true;
      req.session.email = email;
      res.redirect('/dashboard');
    } else {
      res.render('login', { error: 'Invalid Email or Password' });
    }
  });
});

router.get('/dashboard', (req, res) => {
  if (!req.session.loggedin) return res.redirect('/');
  // If you have schoolController.dashboard, use it; else reuse student dashboard as home
  if (schoolController && schoolController.dashboard) {
    schoolController.dashboard(req, res);
  } else {
    studentController.dashboard(req, res);
  }
});

router.get('/students', (req, res) => {
  if (!req.session.loggedin) return res.redirect('/');
  studentController.dashboard(req, res);
});

router.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

module.exports = router;

