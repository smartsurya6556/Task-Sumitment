-- SQL Day 3 - Foreign Keys, Cascades & Integrity Constraints
CREATE TABLE enrollments (
    enroll_id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    dept_id INT REFERENCES departments(dept_id) ON DELETE SET NULL,
    enrolled_on DATE DEFAULT CURRENT_DATE
);

-- Deleting a student cascades and cleans up child enrollment rows automatically
DELETE FROM students WHERE student_id = 1;

-- Deleting a department sets dept_id = NULL on remaining enrollments
DELETE FROM departments WHERE dept_id = 2;
