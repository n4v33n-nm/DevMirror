// scripts/sql_generator.js
// Generates database/seed.sql with 100 problems and their test cases idempotently.

function escapeSql(str) {
  if (str === null || str === undefined) return "''";
  return "'" + str.replace(/'/g, "''") + "'";
}

function escapeSqlInput(str) {
  if (str === null || str === undefined) return "E''";
  return "E'" + str.replace(/\\/g, '\\\\').replace(/'/g, "''").replace(/\n/g, '\\n').replace(/\r/g, '\\r') + "'";
}

function generateSeedSql(problems) {
  let sql = `-- ==============================================================================
-- DevMirror Database Seed Data (PostgreSQL)
-- Development fixtures: 100 Curated DSA Problems with Validated Test Cases
-- Fully idempotent insertion that preserves existing problem IDs and submissions
-- ==============================================================================

-- 1. Insert Sample Developers
INSERT INTO developers (username, email, full_name, github_handle)
VALUES 
    ('alex_coder', 'alex.coder@devmirror.local', 'Alex Morgan', 'alexmorgan-dev'),
    ('priya_tech', 'priya.tech@devmirror.local', 'Priya Sharma', 'priyasharma-code')
ON CONFLICT (username) DO NOTHING;

-- 2. Insert Sample Coding Sessions
INSERT INTO coding_sessions (developer_id, title, session_type, status, started_at, ended_at)
SELECT 1, 'Two Sum Optimization Problem', 'PROBLEM_SOLVING', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '2 hours', CURRENT_TIMESTAMP - INTERVAL '1 hour 30 minutes'
WHERE EXISTS (SELECT 1 FROM developers WHERE id = 1) AND NOT EXISTS (SELECT 1 FROM coding_sessions WHERE title = 'Two Sum Optimization Problem');

INSERT INTO coding_sessions (developer_id, title, session_type, status, started_at, ended_at)
SELECT 1, 'Refactoring Order Processing Service', 'PROJECT_DEV', 'IN_PROGRESS', CURRENT_TIMESTAMP - INTERVAL '45 minutes', NULL
WHERE EXISTS (SELECT 1 FROM developers WHERE id = 1) AND NOT EXISTS (SELECT 1 FROM coding_sessions WHERE title = 'Refactoring Order Processing Service');

INSERT INTO coding_sessions (developer_id, title, session_type, status, started_at, ended_at)
SELECT 2, 'Memory Leak Investigation in Worker Thread', 'DEBUGGING', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '3 hours', CURRENT_TIMESTAMP - INTERVAL '2 hours'
WHERE EXISTS (SELECT 1 FROM developers WHERE id = 2) AND NOT EXISTS (SELECT 1 FROM coding_sessions WHERE title = 'Memory Leak Investigation in Worker Thread');

-- 3. Insert 100 Coding Problems Idempotently
`;

  for (const p of problems) {
    sql += `
INSERT INTO problems (title, description, difficulty, category, supported_language, starter_code, constraints)
SELECT ${escapeSql(p.title)}, ${escapeSql(p.description)}, ${escapeSql(p.difficulty)}, ${escapeSql(p.category)}, 'Java', ${escapeSql(p.starterCode)}, ${escapeSql(p.constraints)}
WHERE NOT EXISTS (SELECT 1 FROM problems WHERE LOWER(TRIM(title)) = LOWER(${escapeSql(p.title)}));
`;
  }

  sql += `\n-- 4. Insert Test Cases for Problems Idempotently\n`;

  for (const p of problems) {
    sql += `-- Test cases for: ${p.title}\n`;
    for (const tc of p.testCases) {
      sql += `INSERT INTO test_cases (problem_id, input, expected_output, hidden)
SELECT p.id, ${escapeSqlInput(tc.input)}, ${escapeSql(tc.expectedOutput)}, ${tc.hidden ? 'TRUE' : 'FALSE'}
FROM problems p
WHERE LOWER(TRIM(p.title)) = LOWER(${escapeSql(p.title)})
  AND NOT EXISTS (
    SELECT 1 FROM test_cases t 
    WHERE t.problem_id = p.id AND t.input = ${escapeSqlInput(tc.input)}
  );
`;
    }
  }

  return sql;
}

module.exports = { generateSeedSql };
