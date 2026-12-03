-- SQL Day 5 - CTEs, Subqueries & Window Functions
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
WHERE mark > (SELECT AVG(mark) FROM students);
