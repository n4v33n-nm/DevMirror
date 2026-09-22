-- ==============================================================================
-- DevMirror Database Seed Data (PostgreSQL)
-- Development fixtures for local testing and inspection
-- ==============================================================================

-- 1. Insert Sample Developers
INSERT INTO developers (username, email, full_name, github_handle)
VALUES 
    ('alex_coder', 'alex.coder@devmirror.local', 'Alex Morgan', 'alexmorgan-dev'),
    ('priya_tech', 'priya.tech@devmirror.local', 'Priya Sharma', 'priyasharma-code')
ON CONFLICT (username) DO NOTHING;

-- 2. Insert Sample Coding Sessions
INSERT INTO coding_sessions (developer_id, title, session_type, status, started_at, ended_at)
VALUES 
    (1, 'Two Sum Optimization Problem', 'PROBLEM_SOLVING', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '2 hours', CURRENT_TIMESTAMP - INTERVAL '1 hour 30 minutes'),
    (1, 'Refactoring Order Processing Service', 'PROJECT_DEV', 'IN_PROGRESS', CURRENT_TIMESTAMP - INTERVAL '45 minutes', NULL),
    (2, 'Memory Leak Investigation in Worker Thread', 'DEBUGGING', 'COMPLETED', CURRENT_TIMESTAMP - INTERVAL '3 hours', CURRENT_TIMESTAMP - INTERVAL '2 hours');

-- 3. Insert Sample Code Snapshots
INSERT INTO code_snapshots (session_id, step_number, code_content, programming_language, execution_result)
VALUES 
    (1, 1, 'class Solution:\n    def twoSum(self, nums, target):\n        for i in range(len(nums)):\n            for j in range(i+1, len(nums)):\n                if nums[i] + nums[j] == target:\n                    return [i, j]', 'python', 'SUCCESS'),
    (1, 2, 'class Solution:\n    def twoSum(self, nums, target):\n        seen = {}\n        for i, n in enumerate(nums):\n            diff = target - n\n            if diff in seen:\n                return [seen[diff], i]\n            seen[n] = i', 'python', 'SUCCESS');

-- 4. Insert Sample Metrics
INSERT INTO developer_metrics (developer_id, metric_category, metric_key, metric_value)
VALUES 
    (1, 'PROBLEM_SOLVING', 'algorithmic_complexity_score', 88.5000),
    (1, 'DEBUG_EFFICIENCY', 'average_fix_duration_minutes', 14.2000),
    (2, 'CODE_QUALITY', 'maintainability_index', 91.0000),
    (2, 'GITHUB_ACTIVITY', 'pr_review_thoroughness_percentile', 94.5000);

-- 5. Insert Sample Test Cases for Two Sum (Problem ID 1)
INSERT INTO test_cases (problem_id, input, expected_output, hidden)
VALUES
    (1, E'2 7 11 15\n9', '0 1', FALSE),
    (1, E'3 2 4\n6', '1 2', FALSE),
    (1, E'3 3\n6', '0 1', FALSE),
    (1, E'1 5 8 10 14\n19', '1 4', TRUE),
    (1, E'-3 4 3 90\n0', '0 2', TRUE);

