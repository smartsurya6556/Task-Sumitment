-- SQL Day 4 - Advanced JOINs (INNER, LEFT, RIGHT & CROSS)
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
CROSS JOIN departments d;
