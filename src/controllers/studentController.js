const Student = require('../models/studentModel');
const fs = require('fs');
const path = require('path');

exports.dashboard = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 5;
  const offset = (page - 1) * limit;
  const search = req.query.search || '';
  const std = req.query.std || '';

  Student.countStudents({ search, std }, (err, countResult) => {
    if (err) throw err;
    const total = countResult[0].count;
    const pages = Math.ceil(total / limit);

    Student.getStudents({ search, std, limit, offset }, (err2, students) => {
      if (err2) throw err2;

      Student.getSchools((err3, schools) => {
        if (err3) throw err3;
        res.render('studentDashboard', {
          email: req.session.email,
          students,
          pages,
          page,
          search,
          std,
          schools,
        });
      });
    });
  });
};

exports.renderEdit = (req, res) => {
  const id = req.params.id;
  Student.getStudentById(id, (err, result) => {
    if (err) throw err;
    const student = result && result[0];
    Student.getSchools((err2, schools) => {
      if (err2) throw err2;
      res.render('editStudent', { student, schools });
    });
  });
};

exports.createStudent = (req, res) => {
  const { name, parent_number, address, std, school_id, dob, status } = req.body;
  const photo = req.file ? req.file.filename : null;

  Student.createStudent(
    { name, parent_number, address, std, school_id, photo, dob, status },
    (err) => {
      if (err) throw err;
      res.redirect('/students');
    }
  );
};

exports.updateStudent = (req, res) => {
  const id = req.params.id;
  const { name, parent_number, address, std, school_id, dob, status } = req.body;
  const photo = req.file ? req.file.filename : null;

  if (photo) {
    // remove old photo
    Student.getStudentById(id, (err, result) => {
      if (!err && result && result[0] && result[0].photo) {
        const oldPath = path.join('public', 'uploads', result[0].photo);
        fs.unlink(oldPath, () => {});
      }
    });
  }

  Student.updateStudent(
    id,
    { name, parent_number, address, std, school_id, dob, photo, status },
    (err) => {
      if (err) throw err;
      res.redirect('/students');
    }
  );
};

exports.deleteStudent = (req, res) => {
  const id = req.params.id;

  Student.getStudentById(id, (err, result) => {
    if (err) throw err;
    const student = result[0];
    if (student && student.photo) {
      fs.unlink(path.join('public', 'uploads', student.photo), () => {});
    }
    Student.deleteStudent(id, (err2) => {
      if (err2) throw err2;
      res.redirect('/students');
    });
  });
};

