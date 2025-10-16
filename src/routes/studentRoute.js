const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ensure uploads dir exists
const uploadsDir = path.join(__dirname, '..', 'public', 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });

// multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname).toLowerCase()),
});
const upload = multer({ storage });

// List/Dashboard
router.get('/students', (req, res) => {
  if (!req.session.loggedin) return res.redirect('/');
  studentController.dashboard(req, res);
});

// Render edit form
router.get('/student/edit/:id', (req, res) => {
  if (!req.session.loggedin) return res.redirect('/');
  studentController.renderEdit(req, res);
});

// Create
router.post('/student/create', upload.single('photo'), (req, res) => {
  if (!req.session.loggedin) return res.redirect('/');
  studentController.createStudent(req, res);
});

// Update
router.post('/student/update/:id', upload.single('photo'), (req, res) => {
  if (!req.session.loggedin) return res.redirect('/');
  studentController.updateStudent(req, res);
});

// Delete
router.get('/student/delete/:id', (req, res) => {
  if (!req.session.loggedin) return res.redirect('/');
  studentController.deleteStudent(req, res);
});

module.exports = router;

