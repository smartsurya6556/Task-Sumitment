// Preloaded PostgreSQL Source Code Dataset for SQL-POSTGRES (Days 1 - 5)
window.SQL_TASK_CODES = {
  1: `-- SQL Day 1 - Relational Schema Design & Primary Keys
CREATE TABLE departments (
    dept_id SERIAL PRIMARY KEY,
    dept_name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE students (
    student_id INT PRIMARY KEY,
    full_name VARCHAR(60) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mark INT CHECK (mark BETWEEN 0 AND 100),
    dept_id INT
);

ALTER TABLE students ADD COLUMN city VARCHAR(40) DEFAULT 'Chennai';`,
  2: `-- SQL Day 2 - SQL CRUD Operations & Prepared Statements
-- 1. CREATE (Insert)
INSERT INTO students (student_id, full_name, email, mark, city) VALUES
(1, 'Arun', 'arun@mail.com', 82, 'Chennai'),
(2, 'Surya', 'surya@mail.com', 95, 'Tenkasi'),
(3, 'Divya', 'divya@mail.com', 88, 'Madurai')
RETURNING *;

-- 2. READ (Filter & Sort)
SELECT student_id, full_name, mark, city
FROM students
WHERE mark >= 85
ORDER BY mark DESC;

-- 3. UPDATE & DELETE
UPDATE students SET mark = 90 WHERE student_id = 1;
DELETE FROM students WHERE student_id = 3;

-- 4. Prepared Statement (PostgreSQL)
PREPARE find_student (INT) AS
SELECT student_id, full_name, mark FROM students WHERE student_id = $1;
EXECUTE find_student(1);`,
  3: `-- SQL Day 3 - Foreign Keys, Cascades & Integrity Constraints
CREATE TABLE enrollments (
    enroll_id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    dept_id INT REFERENCES departments(dept_id) ON DELETE SET NULL,
    enrolled_on DATE DEFAULT CURRENT_DATE
);

-- Deleting a student cascades and cleans up child enrollment rows automatically
DELETE FROM students WHERE student_id = 1;

-- Deleting a department sets dept_id = NULL on remaining enrollments
DELETE FROM departments WHERE dept_id = 2;`,
  4: `-- SQL Day 4 - Advanced JOINs (INNER, LEFT, RIGHT & CROSS)
-- 1. INNER JOIN (Only matching department records)
SELECT s.student_id, s.full_name, d.dept_name
FROM students s
INNER JOIN departments d ON s.dept_id = d.dept_id;

-- 2. LEFT JOIN (All students, even without a department)
SELECT s.full_name, COALESCE(d.dept_name, 'Unassigned') AS department
FROM students s
LEFT JOIN departments d ON s.dept_id = d.dept_id;

-- 3. RIGHT JOIN (All departments, even with zero students)
SELECT d.dept_name, COUNT(s.student_id) AS student_count
FROM students s
RIGHT JOIN departments d ON s.dept_id = d.dept_id
GROUP BY d.dept_name;

-- 4. CROSS JOIN (Every student x department combination)
SELECT s.full_name, d.dept_name
FROM students s
CROSS JOIN departments d;`,
  5: `-- SQL Day 5 - CTEs, Subqueries & Window Functions
-- 1. Common Table Expression (CTE) + Window Function RANK()
WITH ranked_students AS (
    SELECT
        s.full_name,
        d.dept_name,
        s.mark,
        RANK() OVER (PARTITION BY d.dept_name ORDER BY s.mark DESC) AS dept_rank,
        ROW_NUMBER() OVER (ORDER BY s.mark DESC) AS global_row
    FROM students s
    JOIN departments d ON s.dept_id = d.dept_id
)
SELECT full_name, dept_name, mark, dept_rank, global_row
FROM ranked_students
WHERE dept_rank <= 2;

-- 2. Scalar Subquery (Students scoring above class average)
SELECT full_name, mark
FROM students
WHERE mark > (SELECT AVG(mark) FROM students);`
};
