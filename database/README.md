# DevMirror Database Directory

This directory contains database DDL, migration fixtures, and initial test seed scripts for **PostgreSQL**.

---

## Files

- **`schema.sql`**: Baseline DDL defining PostgreSQL tables (`developers`, `coding_sessions`, `code_snapshots`, `developer_metrics`), primary keys, foreign keys, and indexes.
- **`seed.sql`**: Development mock data useful for populating a local development database with sample developers, sessions, and metric entries.

---

## Setup Instructions

### 1. Create the Database

Log in to PostgreSQL using the interactive terminal or `psql`:

```bash
psql -U postgres
```

Create the `devmirror` database:

```sql
CREATE DATABASE devmirror;
\c devmirror
```

### 2. Run the Schema Script

Execute `schema.sql` against the database:

```bash
psql -U postgres -d devmirror -f database/schema.sql
```

### 3. (Optional) Run the Seed Data Script

Seed sample records:

```bash
psql -U postgres -d devmirror -f database/seed.sql
```

---

## Spring Boot Connection Settings

The backend connects to PostgreSQL using the configuration defined in `backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=${SPRING_DATASOURCE_URL:jdbc:postgresql://localhost:5432/devmirror}
spring.datasource.username=${SPRING_DATASOURCE_USERNAME:postgres}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD:postgres}
```

You can customize these by setting environment variables in your terminal or `.env` file before launching the backend:

```bash
export SPRING_DATASOURCE_USERNAME=my_pg_user
export SPRING_DATASOURCE_PASSWORD=my_pg_password
```
*(On Windows PowerShell, use `$env:SPRING_DATASOURCE_PASSWORD="my_pg_password"`)*
