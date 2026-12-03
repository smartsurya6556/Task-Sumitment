-- SQL Day 2 - SQL CRUD Operations & Prepared Statements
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
EXECUTE find_student(1);
