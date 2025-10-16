const db = require('../db');

exports.createStudent = (data, callback) => {
  const sql =
    'INSERT INTO students (name,parent_number,address,std,school_id,photo,dob,status) VALUES (?,?,?,?,?,?,?,?)';
  db.query(
    sql,
    [
      data.name,
      data.parent_number,
      data.address,
      data.std,
      data.school_id,
      data.photo,
      data.dob,
      data.status || 'Active',
    ],
    callback
  );
};

exports.updateStudent = (id, data, callback) => {
  let sql =
    'UPDATE students SET name=?, parent_number=?, address=?, std=?, school_id=?, dob=?, status=?';
  let params = [
    data.name,
    data.parent_number,
    data.address,
    data.std,
    data.school_id,
    data.dob,
    data.status || 'Active',
  ];

  if (data.photo) {
    sql += ', photo=?';
    params.push(data.photo);
  }
  sql += ' WHERE id=?';
  params.push(id);

  db.query(sql, params, callback);
};

exports.getStudentById = (id, callback) => {
  db.query(
    'SELECT s.*, sc.name as school_name FROM students s LEFT JOIN schools sc ON s.school_id = sc.id WHERE s.id=?',
    [id],
    callback
  );
};

exports.getStudents = (options, callback) => {
  let { search, std, limit, offset } = options;
  let where = 'WHERE 1=1';
  let params = [];

  if (search) {
    where += ' AND (s.name LIKE ? OR s.parent_number LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  if (std) {
    where += ' AND std=?';
    params.push(std);
  }

  const sql = `SELECT s.*, sc.name as school_name FROM students s LEFT JOIN schools sc ON s.school_id=sc.id ${where} LIMIT ?,?`;
  db.query(sql, [...params, offset, limit], callback);
};

exports.countStudents = (options, callback) => {
  let { search, std } = options;
  let where = 'WHERE 1=1';
  let params = [];

  if (search) {
    where += ' AND (name LIKE ? OR parent_number LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  if (std) {
    where += ' AND std=?';
    params.push(std);
  }

  const sql = `SELECT COUNT(*) AS count FROM students ${where}`;
  db.query(sql, params, callback);
};

exports.deleteStudent = (id, callback) => {
  db.query('DELETE FROM students WHERE id=?', [id], callback);
};

exports.getSchools = (callback) => {
  db.query('SELECT id,name FROM schools', callback);
};

