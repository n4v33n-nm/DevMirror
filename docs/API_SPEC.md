# DevMirror API Specification

## 1. Protocol & Conventions

- **Base URL**: `http://localhost:8080/api/v1`
- **Format**: All payloads are transmitted using `Content-Type: application/json; charset=UTF-8`.
- **Versioning**: URI path versioning prefixed with `/api/v1/`.

---

## 2. Standard API Envelope

All successful responses conform to the generic `ApiResponse<T>` contract:

```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... },
  "timestamp": "2026-09-19T13:30:00Z"
}
```

All error responses conform to the `ErrorResponse` contract:

```json
{
  "success": false,
  "error": "Not Found",
  "message": "Resource with identifier 42 was not found",
  "status": 404,
  "timestamp": "2026-09-19T13:30:00Z",
  "validationErrors": []
}
```

---

## 3. Endpoints

### 3.1 Health & Diagnostics

#### `GET /api/v1/health`
Checks server availability and operational status.

- **Request**: None
- **Response**: `200 OK`
```json
{
  "success": true,
  "message": "Service is healthy and operational",
  "data": {
    "status": "UP",
    "serviceName": "devmirror-backend",
    "version": "0.0.1-SNAPSHOT",
    "environment": "development",
    "timestamp": "2026-09-19T13:30:00Z"
  },
  "timestamp": "2026-09-19T13:30:00Z"
}
```

---

### 3.2 Problem Test Cases (Public Only)

#### `GET /api/problems/{id}/testcases`
Retrieves public sample test cases for a problem to display in the frontend problem description.
Hidden test cases are strictly filtered out and never returned.

- **Authentication**: Public or Authenticated
- **Response**: `200 OK`
```json
[
  {
    "id": 1,
    "input": "2 7 11 15\n9",
    "expectedOutput": "0 1",
    "hidden": false
  },
  {
    "id": 2,
    "input": "3 2 4\n6",
    "expectedOutput": "1 2",
    "hidden": false
  }
]
```

---

### 3.3 Submissions & Test Case Evaluation

#### `POST /api/submissions`
Creates a submission, compiles untrusted code (if compiled) or prepares runtime environment in Docker once, and executes all test cases (both public and hidden) in fresh isolated Docker containers. Supported languages: `JAVA`, `PYTHON`, `CPP` (C++17), `C` (C11), and `JAVASCRIPT` (Node.js).

- **Authentication**: Required (`Authorization: Bearer <jwt_token>`)
- **Request Body**:
```json
{
  "problemId": 1,
  "language": "JAVA",
  "sourceCode": "class Solution { public int[] twoSum(int[] nums, int target) { ... } }"
}
```
*Note: `language` accepts `JAVA`, `PYTHON`, `CPP` (or `C++`), `C`, and `JAVASCRIPT` (or `JS`).*
- **Response**: `201 Created`
```json
{
  "id": 42,
  "submissionId": 42,
  "problemId": 1,
  "language": "JAVA",
  "status": "ACCEPTED",
  "executionTimeMs": 1540,
  "memoryUsedKb": 36872,
  "submittedAt": "2026-09-21T11:36:32Z",
  "passedTests": 5,
  "totalTests": 5,
  "testResults": [
    {
      "testCaseId": 1,
      "status": "PASSED",
      "actualOutput": "0 1\n",
      "executionTimeMs": 310,
      "memoryUsedKb": 36800,
      "errorMessage": null,
      "hidden": false
    },
    {
      "testCaseId": 4,
      "status": "PASSED",
      "actualOutput": null,
      "executionTimeMs": 305,
      "memoryUsedKb": 36820,
      "errorMessage": null,
      "hidden": true
    }
  ]
}
```
*Note: `expectedOutput` is never exposed for any test cases in submission responses, and `actualOutput` is masked for hidden test cases.*

#### `GET /api/submissions/{id}`
Retrieves submission evaluation details by ID. Strictly enforces that users can only view their own submissions (HTTP 403 if accessed by another user).

- **Authentication**: Required (`Authorization: Bearer <jwt_token>`)
- **Response**: `200 OK` (with the same schema as above).


---

## 4. Standard HTTP Status Codes

| Status Code | Description | Usage |
| :--- | :--- | :--- |
| `200 OK` | Standard success | Resource retrieved or updated successfully |
| `201 Created` | Creation success | New resource successfully created |
| `400 Bad Request` | Client validation failure | Malformed JSON or failed field validation |
| `404 Not Found` | Target not found | Requested entity ID does not exist |
| `500 Internal Error` | Server error | Unexpected uncaught system fault |
