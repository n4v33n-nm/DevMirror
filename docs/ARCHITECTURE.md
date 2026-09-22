# DevMirror System Architecture

## 1. Overview

DevMirror is a secure developer analytics platform designed to analyze the software development lifecycle from problem formulation to code delivery:
- **Problem Solving**: Algorithmic reasoning, time-to-first-solution, revision depth.
- **Code Quality**: Cyclomatic complexity, maintainability index, code cleanliness.
- **Debugging Efficiency**: Diagnostic time, error recovery cadence, root cause discovery speed.
- **GitHub Activity**: Pull request turnaround, commit frequency, collaboration effectiveness.

---

## 2. High-Level Architecture Diagram

```
+-------------------------------------------------------------+
|                 Frontend Client (React SPA)                 |
|  - React Router (Navigation)                                |
|  - Axios Client (/api proxy via Vite)                       |
|  - UI Pages: Home, Health Dashboard, Analytics Views        |
+-------------------------------------------------------------+
                              |
                              | HTTP / JSON (REST)
                              v
+-------------------------------------------------------------+
|               Backend Server (Spring Boot 3)                |
|                                                             |
|  [Controller Layer]  HealthController, AnalyticsControllers |
|          |                                                  |
|  [Service Layer]     Business logic, validations, rules     |
|          |                                                  |
|  [Repository Layer]  Spring Data JPA repository interfaces  |
|          |                                                  |
|  [Entity Layer]      JPA Entities mapped to PostgreSQL      |
|                                                             |
|  [Cross-Cutting]     GlobalExceptionHandler, WebConfig/CORS |
+-------------------------------------------------------------+
                              |
                              | JDBC / Hibernate ORM
                              v
+-------------------------------------------------------------+
|                 PostgreSQL Relational Store                 |
|  - developers, coding_sessions, code_snapshots, metrics     |
+-------------------------------------------------------------+
```

---

## 3. Backend Layered Architecture

The backend strictly follows a layered architecture to maintain clear boundaries and testability:

### 1. `controller`
- **Role**: REST entry points.
- **Responsibilities**: Accepts incoming HTTP requests, performs input validation (`@Valid`), delegates processing to services, and wraps returned data in standard `ApiResponse<T>` envelopes.

### 2. `service`
- **Role**: Domain logic and orchestration.
- **Responsibilities**: Contains business rules, transactions (`@Transactional`), computations, metric aggregations, and raises domain-specific exceptions (e.g., `ResourceNotFoundException`).

### 3. `repository`
- **Role**: Data access layer.
- **Responsibilities**: Extends `JpaRepository<T, ID>` from Spring Data JPA to provide type-safe CRUD operations, pagination, and custom JPQL/native SQL queries.

### 4. `entity`
- **Role**: Relational database mapping.
- **Responsibilities**: JPA models mapped to PostgreSQL tables. Extends `BaseEntity` to inherit standard auditing columns (`id`, `createdAt`, `updatedAt`).

### 5. `dto` (Data Transfer Objects)
- **Role**: Network serialization contracts.
- **Responsibilities**: Decouples API payloads from internal database schemas. Prevents over-fetching and keeps API contracts version-resilient.

### 6. `exception`
- **Role**: Error handling and status mapping.
- **Responsibilities**: Houses custom domain exceptions and a centralized `@RestControllerAdvice` (`GlobalExceptionHandler`) to translate exceptions into structured HTTP error responses.

### 7. `config`
- **Role**: Framework infrastructure and middleware.
- **Responsibilities**: Configures Cross-Origin Resource Sharing (CORS), Jackson JSON serialization, WebMvc behavior, and security filters.

---

## 4. Frontend Architecture

The frontend is structured as a component-driven Single Page Application (SPA):

- **`src/api/client.js`**: Preconfigured Axios instance with base URL, timeout, headers, and response interceptors.
- **`src/routes/`**: Centralized routing declarations via `react-router-dom`.
- **`src/components/`**: Atomic, reusable interface elements (Navigation, Badges, Cards, Footers).
- **`src/pages/`**: View-level compositions that bind UI components to backend endpoints.
- **Design Tokens**: Standardized CSS custom properties in `index.css` supporting dark mode, typography hierarchy, and fluid spacing without external CSS framework lock-in.

---

## 5. Security & Isolation Considerations

- **CORS Protection**: Access to backend REST endpoints is strictly controlled via `WebConfig`.
- **Credential Segregation**: Database secrets and external tokens are managed via environment variables and excluded by `.gitignore`.
- **Stateless Communication**: Backend endpoints are stateless and communicate via standard JSON payloads.
- **Strict Identity Enforcement**: Submissions and user operations resolve `userId` exclusively from the authenticated JWT `Principal` (`SecurityContextHolder`), preventing identity spoofing.

---

## 6. Isolated Docker Execution Engine (Phase 8.1)

DevMirror executes untrusted user source code strictly inside isolated, ephemeral Docker containers (`DockerJavaExecutionSandbox`).
Host-level execution (`Runtime.exec` / `ProcessBuilder` targeting host shells) is strictly forbidden for user submissions.

### Sandboxing Defenses:
- **Ephemeral Containers**: Run with `--rm`, removed immediately upon completion.
- **Zero Network Access**: `--network none` denies inbound and outbound network connectivity, preventing SSRF, external exfiltration, and socket binding.
- **Resource Constraints**:
  - Memory ceiling: `--memory 256m --memory-swap 256m`
  - CPU allocation: `--cpus 1.0`
  - Process ceiling: `--pids-limit 64` (mitigating fork bombs)
  - Output truncation & File size limits: `ulimit -f` and maximum stdout/stderr buffer limits.
- **Privilege Dropping**: `--security-opt no-new-privileges:true` and unprivileged UID execution (`--user 1000:1000`).
- **Path & Output Sanitization**: Host file system paths are stripped from compiler and runtime diagnostic outputs.

---

## 7. Test Case Evaluation Engine (Phase 8.2)

Phase 8.2 evolves the execution subsystem into an automated assessment engine evaluating submissions against public and hidden test cases:

### Pipeline Flow:
```
POST /api/submissions
  -> SubmissionServiceImpl (persists PENDING submission with JWT user)
  -> TestCaseEvaluationService
       -> SolutionHarness (injects DevMirrorRunner for LeetCode-style method solutions if main() is absent)
       -> JavaExecutionSandbox.createSession(submissionId, preparedCode)
            -> Session.compile() (runs javac inside Docker; on error, halts evaluation immediately)
            -> Loop over TestCases:
                 -> Session.executeTestCase(input) (runs isolated Docker container with stdin redirection)
                 -> OutputComparator.compare(expectedOutput, actualOutput)
                 -> Record SubmissionTestCaseResult
                 -> If WRONG_ANSWER / RUNTIME_ERROR / TIME_LIMIT_EXCEEDED -> Early terminate evaluation
       -> Persist all SubmissionTestCaseResult records to PostgreSQL
       -> Update Submission status (ACCEPTED, WRONG_ANSWER, TIME_LIMIT_EXCEEDED, RUNTIME_ERROR, COMPILE_ERROR)
  -> Return enriched SubmissionResponse
```

### Compile-Once Session Optimization:
Compilation occurs exactly once per submission inside a dedicated Docker container, producing `.class` bytecodes in a temporary sandbox directory. Subsequent test case runs launch fresh, isolated containers mounting the compiled bytecodes, eliminating static mutable state leakage while avoiding redundant `javac` overhead.

### Public vs. Hidden Test Case Security:
- `test_cases.hidden = true` flags hidden test cases.
- `GET /api/problems/{id}/testcases` filters out hidden test cases (`WHERE hidden = false`).
- Submission evaluation returns masked results for hidden test cases: `actualOutput` is nullified for hidden cases unless specifically authorized, and `expectedOutput` is NEVER returned by the submission evaluation or detail endpoints.

