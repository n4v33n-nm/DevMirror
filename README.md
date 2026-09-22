# DevMirror 🪞

> **A Secure Developer Analytics Platform**  
> DevMirror analyzes how a software developer approaches coding challenges, writes clean code, debugs errors, collaborates across GitHub projects, and evolves their technical proficiency over time.

---

## 🚀 Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18+, JavaScript (ES6+), HTML5, CSS3, Axios, React Router v6 |
| **Backend** | Java 17+, Spring Boot 3.3.x, Maven, Spring Web, Spring Data JPA |
| **Database** | PostgreSQL 16+ |
| **Architecture** | Layered Clean Architecture (Controller, Service, Repository, Entity, DTO, Exception, Config) |

---

## 📁 Repository Structure

```
DevMirror/
├── backend/                  # Spring Boot REST API
│   ├── src/main/java/com/devmirror/
│   │   ├── config/           # Cross-Origin and Spring configuration
│   │   ├── controller/       # REST API endpoints
│   │   ├── dto/              # Request/Response data transfer objects
│   │   ├── entity/           # JPA domain models
│   │   ├── exception/        # Custom exceptions and global error advice
│   │   ├── repository/       # Spring Data JPA data access interfaces
│   │   └── service/          # Business logic and domain service interfaces
│   ├── src/main/resources/   # Application properties and configurations
│   ├── src/test/             # Unit and integration test suites
│   └── pom.xml               # Maven project object model
├── frontend/                 # React Single Page Application (Vite)
│   ├── src/
│   │   ├── api/              # Axios HTTP client instance & interceptors
│   │   ├── components/       # Reusable UI components (Navbar, Footer, Badges)
│   │   ├── pages/            # View pages (Home, SystemStatus, NotFound)
│   │   ├── routes/           # React Router route definitions
│   │   ├── App.jsx           # Top-level application shell
│   │   └── main.jsx          # React DOM entry point
│   ├── package.json          # Node dependencies and build scripts
│   └── vite.config.js        # Vite build tool and development proxy setup
├── database/                 # Database DDL, migrations, and seed scripts
│   ├── schema.sql            # Core database schema
│   ├── seed.sql              # Development fixtures and test seed data
│   └── README.md             # Database provisioning instructions
├── docs/                     # Technical documentation
│   ├── ARCHITECTURE.md       # Detailed system design & layer responsibilities
│   ├── API_SPEC.md           # REST API conventions and endpoint reference
│   └── GETTING_STARTED.md    # Developer onboarding guide
├── .gitignore                # Multi-environment Git ignore rules
└── README.md                 # Project overview and index
```

---

## ⚡ Quick Start

### Prerequisites
- **Java**: OpenJDK 17 or higher
- **Maven**: 3.8+
- **Node.js**: v18+ (v20+ recommended)
- **npm**: v9+
- **PostgreSQL**: v14+ (service running on port 5432)

---

### 1. Backend Setup

1. Open a terminal and navigate to `backend/`:
   ```bash
   cd backend
   ```
2. Build and run tests:
   ```bash
   mvn clean test
   ```
3. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```
   *The backend starts at `http://localhost:8080`.*  
   *Verify health status at `http://localhost:8080/api/v1/health`.*

---

### 2. Frontend Setup

1. In a new terminal, navigate to `frontend/`:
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
   *The frontend starts at `http://localhost:5173`.*  
   *API requests to `/api/*` are automatically proxied to `http://localhost:8080`.*

---

## 🗄️ Database Setup

Refer to [`database/README.md`](database/README.md) for detailed PostgreSQL setup instructions and executing [`database/schema.sql`](database/schema.sql).

---

## 📖 Documentation

- [System Architecture & Design Patterns](docs/ARCHITECTURE.md)
- [REST API Specification](docs/API_SPEC.md)
- [Developer Onboarding & Getting Started](docs/GETTING_STARTED.md)

---

## 🛡️ Design Principles

1. **Separation of Concerns**: Strict boundary between presentation, business rules, persistence, and transport objects.
2. **Independent Deployability**: Frontend and Backend operate and scale independently with well-defined REST contracts.
3. **Fail-Fast Error Handling**: Centralized exception advice translating domain and validation faults into unified HTTP status envelopes.
