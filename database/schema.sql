-- ==============================================================================
-- DevMirror Database Schema (PostgreSQL)
-- Baseline DDL for developer profiles, coding sessions, metrics, and snapshots
-- ==============================================================================

-- Drop tables in reverse dependency order if recreating
DROP TABLE IF EXISTS developer_metrics CASCADE;
DROP TABLE IF EXISTS code_snapshots CASCADE;
DROP TABLE IF EXISTS coding_sessions CASCADE;
DROP TABLE IF EXISTS developers CASCADE;

-- 1. Developers Table
CREATE TABLE developers (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    full_name VARCHAR(150),
    github_handle VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- Index for lookup by username and email
CREATE INDEX idx_developers_username ON developers(username);
CREATE INDEX idx_developers_email ON developers(email);

-- 2. Coding Sessions Table
CREATE TABLE coding_sessions (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT NOT NULL REFERENCES developers(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    session_type VARCHAR(50) NOT NULL, -- e.g., 'PROBLEM_SOLVING', 'PROJECT_DEV', 'DEBUGGING'
    status VARCHAR(50) NOT NULL DEFAULT 'IN_PROGRESS', -- 'IN_PROGRESS', 'COMPLETED', 'ABANDONED'
    started_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    ended_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_coding_sessions_developer_id ON coding_sessions(developer_id);
CREATE INDEX idx_coding_sessions_status ON coding_sessions(status);

-- 3. Code Snapshots Table (Time-series recording of code evolution)
CREATE TABLE code_snapshots (
    id BIGSERIAL PRIMARY KEY,
    session_id BIGINT NOT NULL REFERENCES coding_sessions(id) ON DELETE CASCADE,
    step_number INTEGER NOT NULL,
    code_content TEXT NOT NULL,
    programming_language VARCHAR(50) NOT NULL,
    execution_result VARCHAR(50), -- 'SUCCESS', 'RUNTIME_ERROR', 'SYNTAX_ERROR', 'TEST_FAILED'
    snapshot_timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT uq_session_step UNIQUE(session_id, step_number)
);

CREATE INDEX idx_code_snapshots_session_id ON code_snapshots(session_id);

-- 4. Developer Metrics Table (Aggregated analytical observations)
CREATE TABLE developer_metrics (
    id BIGSERIAL PRIMARY KEY,
    developer_id BIGINT NOT NULL REFERENCES developers(id) ON DELETE CASCADE,
    metric_category VARCHAR(100) NOT NULL, -- 'PROBLEM_SOLVING', 'CODE_QUALITY', 'DEBUG_EFFICIENCY', 'GITHUB_ACTIVITY'
    metric_key VARCHAR(100) NOT NULL,      -- e.g., 'avg_time_to_first_fix_seconds', 'cyclomatic_complexity_trend'
    metric_value NUMERIC(10, 4) NOT NULL,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX idx_developer_metrics_developer_category ON developer_metrics(developer_id, metric_category);

-- 5. Developer Profiles Table (1-to-1 extension of registered users table)
CREATE TABLE IF NOT EXISTS developer_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    primary_language VARCHAR(50) NOT NULL,
    experience_level VARCHAR(50) NOT NULL,
    bio VARCHAR(1000),
    github_username VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_developer_profiles_user_id ON developer_profiles(user_id);

-- 6. Problems Table (Coding Challenges Foundation)
CREATE TABLE IF NOT EXISTS problems (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    difficulty VARCHAR(20) NOT NULL,
    category VARCHAR(50) NOT NULL,
    supported_language VARCHAR(50) NOT NULL DEFAULT 'Java',
    starter_code TEXT NOT NULL,
    constraints TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_problems_difficulty ON problems(difficulty);
CREATE INDEX IF NOT EXISTS idx_problems_category ON problems(category);

-- 7. Submissions Table (Code Submissions Foundation)
CREATE TABLE IF NOT EXISTS submissions (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    problem_id BIGINT NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    language VARCHAR(50) NOT NULL,
    source_code TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    execution_time_ms BIGINT,
    memory_used_kb BIGINT,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_submissions_user_id ON submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_problem_id ON submissions(problem_id);
CREATE INDEX IF NOT EXISTS idx_submissions_user_problem ON submissions(user_id, problem_id);
CREATE INDEX IF NOT EXISTS idx_submissions_status ON submissions(status);

-- 8. Test Cases Table (Phase 8.2 Evaluation Engine)
CREATE TABLE IF NOT EXISTS test_cases (
    id BIGSERIAL PRIMARY KEY,
    problem_id BIGINT NOT NULL REFERENCES problems(id) ON DELETE CASCADE,
    input TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    hidden BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_test_cases_problem_id ON test_cases(problem_id);
CREATE INDEX IF NOT EXISTS idx_test_cases_hidden ON test_cases(hidden);

-- 9. Submission Test Case Results Table (Individual Test Execution Outcomes)
CREATE TABLE IF NOT EXISTS submission_test_case_results (
    id BIGSERIAL PRIMARY KEY,
    submission_id BIGINT NOT NULL REFERENCES submissions(id) ON DELETE CASCADE,
    test_case_id BIGINT NOT NULL REFERENCES test_cases(id) ON DELETE CASCADE,
    status VARCHAR(30) NOT NULL,
    actual_output TEXT,
    execution_time_ms BIGINT,
    memory_used_kb BIGINT,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_stcr_submission_id ON submission_test_case_results(submission_id);
CREATE INDEX IF NOT EXISTS idx_stcr_test_case_id ON submission_test_case_results(test_case_id);

