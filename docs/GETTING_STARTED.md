# DevMirror Developer Getting Started Guide

Welcome to the DevMirror developer setup guide. This guide will walk you through setting up, configuring, and verifying the application in your local development environment.

---

## 1. System Requirements

Ensure you have the following prerequisites installed:
- **Java 17 JDK** (Oracle JDK 17, Eclipse Temurin 17, or OpenJDK 17)
- **Apache Maven 3.8+**
- **Node.js 18+** & **npm 9+**
- **PostgreSQL 14+**

---

## 2. Environment Verification

Run the following commands in your shell to verify tool installations:

```bash
java -version
mvn -version
node -v
npm -v
psql --version
```

---

## 3. Database Initialization

1. Start your local PostgreSQL server if it is not running.
2. Create the `devmirror` database:
   ```bash
   psql -U postgres -c "CREATE DATABASE devmirror;"
   ```
3. Initialize the schema:
   ```bash
   psql -U postgres -d devmirror -f database/schema.sql
   ```
4. (Optional) Load development seed fixtures:
   ```bash
   psql -U postgres -d devmirror -f database/seed.sql
   ```

---

## 4. Running the Backend

1. Move to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Build and verify test suites:
   ```bash
   mvn clean test
   ```
3. Start the application:
   ```bash
   mvn spring-boot:run
   ```
4. Test the health endpoint:
   ```bash
   curl http://localhost:8080/api/v1/health
   ```
   You should receive a `200 OK` JSON response with `status: "UP"`.

---

## 5. Running the Frontend

1. Open another terminal and move to `frontend/`:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to:
   - Application Home: `http://localhost:5173/`
   - System Status & Backend Connectivity: `http://localhost:5173/status`

---

## 6. Development Tips

- **Vite Proxy**: Frontend requests to `/api/*` are configured in `vite.config.js` to automatically forward to `http://localhost:8080/api/*`, eliminating CORS hurdles in local development.
- **H2 Test Database**: Automated tests in `backend/src/test` utilize an embedded H2 database to allow `mvn test` to pass immediately without requiring live database credentials.
