-- SQL Day 1 - Relational Schema Design & Primary Keys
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

ALTER TABLE students ADD COLUMN city VARCHAR(40) DEFAULT 'Chennai';
