// SQL-POSTGRES Days 1 - 5 Live Code Reader & Execution Trace Presets
window.SQL_LIVE_TRACES = {
  1: {
    title: 'SQL Day 1: Relational Schema Design & Primary Keys',
    language: 'sql',
    tasks: [
      {
        label: '1. CREATE TABLE & Primary Key',
        title: 'Defining departments & students with Constraints',
        blockNames: { 0: '1. DDL Table (Red)', 1: '2. PRIMARY KEY (Amber)', 2: '3. Constraints (Sky)', 3: '4. Result (Emerald)' },
        code: `CREATE TABLE departments (
  dept_id SERIAL PRIMARY KEY,
  dept_name VARCHAR(50) UNIQUE NOT NULL
);
CREATE TABLE students (
  student_id INT PRIMARY KEY,
  full_name VARCHAR(60) NOT NULL,
  mark INT CHECK (mark BETWEEN 0 AND 100)
);`,
        lineBlocks: [0, 1, 2, 0, 0, 1, 2, 2, 0],
        steps: [
          { line: 2, nextLine: 3, block: 1, note: 'dept_id SERIAL PRIMARY KEY auto-generates unique non-null IDs', vars: { table: 'departments', pk: 'dept_id' }, ui: [{ label: 'departments', sub: 'dept_id (PK) | dept_name (UNIQUE)', value: 'Schema Ready', block: 1 }], console: [] },
          { line: 8, nextLine: 8, block: 3, note: 'students created with student_id PK and CHECK (0..100)', vars: { table: 'students', check: '0..100' }, ui: [{ label: 'students', sub: 'student_id (PK) | mark CHECK(0..100)', value: 'Created', block: 3 }], console: ['CREATE TABLE departments -> OK', 'CREATE TABLE students -> OK'] }
        ]
      }
    ]
  },
  2: {
    title: 'SQL Day 2: SQL CRUD Operations & Prepared Statements',
    language: 'sql',
    tasks: [
      {
        label: '1. INSERT, SELECT, UPDATE, DELETE',
        title: 'Full CRUD Lifecycle on students',
        blockNames: { 0: '1. INSERT (Red)', 1: '2. SELECT Filter (Amber)', 2: '3. UPDATE / DELETE (Sky)', 3: '4. Result (Emerald)' },
        code: `INSERT INTO students (student_id, full_name, mark) VALUES (1, 'Arun', 82), (2, 'Surya', 95);
SELECT student_id, full_name, mark FROM students WHERE mark >= 80 ORDER BY mark DESC;
UPDATE students SET mark = 90 WHERE student_id = 1;
DELETE FROM students WHERE student_id = 2;`,
        lineBlocks: [0, 1, 2, 2],
        steps: [
          { line: 1, nextLine: 2, block: 0, note: 'Insert 2 rows: (1, Arun, 82) and (2, Surya, 95)', vars: { inserted: 2 }, ui: [{ label: 'INSERT', value: '2 rows added', block: 0 }], console: ['INSERT 0 2'] },
          { line: 2, nextLine: 3, block: 1, note: 'SELECT ordered DESC returns Surya (95), Arun (82)', vars: { rows: 2 }, ui: [{ label: 'SELECT DESC', value: 'Surya (95), Arun (82)', block: 1 }], console: ['2 | Surya | 95', '1 | Arun  | 82'] },
          { line: 4, nextLine: 4, block: 3, note: 'Update ID 1 -> 90 and Delete ID 2 -> 1 row remains', vars: { remaining: 1 }, ui: [{ label: 'Final Table', value: '1 | Arun | 90', block: 3 }], console: ['UPDATE 1', 'DELETE 1'] }
        ]
      },
      {
        label: '2. Prepared Statement (PostgreSQL)',
        title: 'PREPARE & EXECUTE Parameterized Query',
        blockNames: { 0: '1. PREPARE (Red)', 1: '2. Bind Params (Amber)', 2: '3. EXECUTE (Sky)', 3: '4. Result (Emerald)' },
        code: `PREPARE get_student (INT) AS
  SELECT student_id, full_name, mark FROM students WHERE student_id = $1;
EXECUTE get_student(1);`,
        lineBlocks: [0, 1, 3],
        steps: [
          { line: 3, nextLine: 3, block: 3, note: 'EXECUTE binds $1 = 1 safely without SQL injection', vars: { '$1': 1 }, ui: [{ label: 'Prepared Output', value: '1 | Arun | 90', block: 3 }], console: ['1 | Arun | 90'] }
        ]
      }
    ]
  },
  3: {
    title: 'SQL Day 3: Foreign Keys, Cascades & Integrity Constraints',
    language: 'sql',
    tasks: [
      {
        label: '1. ON DELETE CASCADE & SET NULL',
        title: 'Referential Integrity Across Parent & Child Tables',
        blockNames: { 0: '1. FOREIGN KEY (Red)', 1: '2. CASCADE Rule (Amber)', 2: '3. Parent Delete (Sky)', 3: '4. Child Sync (Emerald)' },
        code: `CREATE TABLE enrollments (
  enroll_id INT PRIMARY KEY,
  student_id INT REFERENCES students(student_id) ON DELETE CASCADE,
  dept_id INT REFERENCES departments(dept_id) ON DELETE SET NULL
);
DELETE FROM students WHERE student_id = 1;`,
        lineBlocks: [0, 0, 1, 1, 0, 2],
        steps: [
          { line: 3, nextLine: 6, block: 1, note: 'enrollments links student_id with ON DELETE CASCADE', vars: { fk: 'student_id', rule: 'ON DELETE CASCADE' }, ui: [{ label: 'FK Constraint', value: 'ON DELETE CASCADE', block: 1 }], console: [] },
          { line: 6, nextLine: 6, block: 3, note: 'Deleting student 1 automatically deletes child enrollments for student 1!', vars: { cascadedDeletes: 'auto' }, ui: [{ label: 'Cascade Applied', value: 'Orphan rows prevented', block: 3 }], console: ['DELETE 1 (student 1 + matching enrollments cascaded)'] }
        ]
      }
    ]
  },
  4: {
    title: 'SQL Day 4: Advanced JOINs (INNER, LEFT, RIGHT, CROSS)',
    language: 'sql',
    tasks: [
      {
        label: '1. INNER JOIN vs LEFT JOIN',
        title: 'Combining students & departments',
        blockNames: { 0: '1. Base Tables (Red)', 1: '2. INNER JOIN (Amber)', 2: '3. LEFT JOIN (Sky)', 3: '4. Output (Emerald)' },
        code: `-- INNER JOIN: only matching dept_id
SELECT s.full_name, d.dept_name
FROM students s INNER JOIN departments d ON s.dept_id = d.dept_id;
-- LEFT JOIN: keep all students even if dept_id is NULL
SELECT s.full_name, COALESCE(d.dept_name, 'Unassigned') AS dept
FROM students s LEFT JOIN departments d ON s.dept_id = d.dept_id;`,
        lineBlocks: [0, 1, 1, 0, 2, 2],
        steps: [
          { line: 3, nextLine: 6, block: 1, note: 'INNER JOIN returns only students with a valid dept_id', vars: { matched: 2 }, ui: [{ label: 'INNER JOIN', value: 'Arun->CSE, Surya->AI', block: 1 }], console: ['Arun | CSE', 'Surya | AI'] },
          { line: 6, nextLine: 6, block: 3, note: 'LEFT JOIN preserves Divya (dept_id NULL -> Unassigned)', vars: { totalRows: 3 }, ui: [{ label: 'LEFT JOIN', value: 'Divya -> Unassigned', block: 3 }], console: ['Arun | CSE', 'Surya | AI', 'Divya | Unassigned'] }
        ]
      }
    ]
  },
  5: {
    title: 'SQL Day 5: CTEs, Subqueries & Window Functions',
    language: 'sql',
    tasks: [
      {
        label: '1. CTE & RANK() Window Function',
        title: 'Ranking Top Scorers per Department',
        blockNames: { 0: '1. WITH CTE (Red)', 1: '2. Window OVER() (Amber)', 2: '3. Filter Rank<=2 (Sky)', 3: '4. Output (Emerald)' },
        code: `WITH ranked_students AS (
  SELECT full_name, dept_name, mark,
         RANK() OVER (PARTITION BY dept_name ORDER BY mark DESC) AS rnk
  FROM students
)
SELECT full_name, dept_name, mark, rnk
FROM ranked_students WHERE rnk <= 2;`,
        lineBlocks: [0, 1, 1, 1, 0, 2, 3],
        steps: [
          { line: 3, nextLine: 6, block: 1, note: 'RANK() partitions rows by dept_name and ranks marks descending', vars: { partition: 'dept_name', windowFn: 'RANK()' }, ui: [{ label: 'CTE Ranked', value: 'Partitioned by dept', block: 1 }], console: [] },
          { line: 7, nextLine: 7, block: 3, note: 'Filter rnk <= 2 returns top 2 students per department', vars: { returned: 3 }, ui: [{ label: 'Top Ranks', value: 'Surya #1 (95), Arun #1 (90)', block: 3 }], console: ['Surya | AI  | 95 | rnk=1', 'Arun  | CSE | 90 | rnk=1'] }
        ]
      },
      {
        label: '2. Above-Average Subquery',
        title: 'Scalar Subquery Comparison',
        blockNames: { 0: '1. Inner AVG() (Red)', 1: '2. Outer Filter (Amber)', 2: '3. Compare > AVG (Sky)', 3: '4. Output (Emerald)' },
        code: `SELECT full_name, mark
FROM students
WHERE mark > (SELECT AVG(mark) FROM students);`,
        lineBlocks: [1, 1, 2],
        steps: [
          { line: 3, nextLine: 3, block: 3, note: 'Inner subquery computes AVG(mark)=85.0 -> returns Surya (95) & Arun (90)', vars: { avgMark: 85.0 }, ui: [{ label: 'Above AVG (85.0)', value: 'Surya (95), Arun (90)', block: 3 }], console: ['Surya | 95', 'Arun  | 90'] }
        ]
      }
    ]
  }
};
