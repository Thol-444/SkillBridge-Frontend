# SkillBridge – Full-Stack Freelancing Marketplace

**Connecting Skills with Opportunities.**

SkillBridge is a full-stack freelancing marketplace designed to connect clients, freelancers, and students through a single platform. Inspired by platforms like Fiverr and Upwork, it aims to provide an accessible environment where users can discover services, showcase their skills, collaborate on projects, and grow professionally.

The platform is being developed with a modern React frontend, Java Spring Boot backend, and PostgreSQL database, following a scalable layered architecture.

## 🌐 Project Links

- **Live :** [https://skill-bridge-frontend-one-topaz.vercel.app/](https://skill-bridge-frontend-one-topaz.vercel.app/)
- **GitHub  Repository:** [https://github.com/Thol-444/SkillBridge-Frontend](https://github.com/Thol-444/SkillBridge-Frontend)
- **Backend:** Spring Boot 

> **Note:** The frontend is currently deployed on Vercel. The backend and PostgreSQL database are under local development and are not yet publicly deployed.

## 🎯 Project Objectives

- Connect clients with skilled freelancers and students.
- Provide a platform to discover and offer freelance services.
- Help freelancers showcase their skills and portfolios.
- Enable clients to find suitable talent for their projects.
- Provide students with opportunities to gain practical experience.
- Build a secure and scalable freelancing ecosystem.

## 👥 User Roles

SkillBridge supports three primary user roles:

| Role       | Description                                                           |
| ---------- | --------------------------------------------------------------------- |
| CLIENT     | Discover services, find freelancers, and manage projects.             |
| FREELANCER | Create service offerings, showcase skills, and work with clients.     |
| STUDENT    | Explore opportunities, develop skills, and gain practical experience. |

## ✨ Features

### Implemented

- Modern and responsive landing page.
- Interactive navigation and mobile menu.
- Service discovery and category filtering.
- Search interface for exploring services.
- Dynamic service cards with images.
- Interactive save/favorite service buttons.
- Spring Boot REST API.
- PostgreSQL database connectivity.
- User registration and login APIs.
- Role-based user registration.
- Email uniqueness validation.
- Secure password hashing using BCrypt.
- Centralized exception handling.
- REST API validation and HTTP status responses.
- Frontend deployment using Vercel.

### Planned Features

- Role-based dashboards.
- Freelancer profiles and portfolios.
- Service creation, editing, and management.
- Project posting and applications.
- Real-time messaging and chat.
- Secure online payments using Razorpay.
- JWT-based authentication and authorization.
- Reviews and ratings.
- Notifications.
- Admin-level platform management, if introduced as a separate management function.

## 🛠️ Technology Stack

### Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Lucide React

### Backend

- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Spring Security Crypto
- BCrypt Password Encoder
- Maven
- RESTful APIs
- Jakarta Bean Validation

### Database

- PostgreSQL
- pgAdmin

### Tools and Deployment

- Git
- GitHub
- Postman
- Visual Studio Code
- IntelliJ IDEA
- Vercel

## 🏗️ Project Architecture

```text
SkillBridge/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── data/
│   │   │   └── services.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── package.json
│   └── README.md
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/skillbridge/api/
│   │       │       ├── config/
│   │       │       ├── controller/
│   │       │       ├── dto/
│   │       │       ├── entity/
│   │       │       ├── repository/
│   │       │       └── service/
│   │       └── resources/
│   │           └── application.yml
│   └── pom.xml
│
└── README.md
```

## ⚙️ Backend Architecture

The backend follows a layered architecture to maintain separation of concerns.

| Layer      | Responsibility                                                   |
| ---------- | ---------------------------------------------------------------- |
| Controller | Handles HTTP requests and API responses.                         |
| Service    | Contains business logic and validation.                          |
| Repository | Communicates with the PostgreSQL database using Spring Data JPA. |
| Entity     | Represents database tables and their fields.                     |
| DTO        | Transfers request and response data.                             |
| Config     | Contains application configuration and password encoder setup.   |

### Authentication Module

The authentication module currently supports:

- User registration.
- User login.
- Email uniqueness checking.
- Password hashing using BCrypt.
- Invalid credential handling.
- Request validation.
- Centralized exception handling.

**Authentication API Endpoints**

| Method | Endpoint             | Description                       |
| ------ | -------------------- | --------------------------------- |
| POST   | `/api/auth/register` | Register a new user.              |
| POST   | `/api/auth/login`    | Authenticate an existing user.    |
| GET    | `/api/health`        | Check backend application status. |

### Sample Registration Request

```json
{
  "name": "Nihaarika",
  "email": "nihaarika@example.com",
  "password": "YourPassword123",
  "role": "FREELANCER"
}
```

Supported roles:

```text
CLIENT
FREELANCER
STUDENT
```

### HTTP Status Codes

| Status | Meaning                      |
| ------ | ---------------------------- |
| 200    | Successful login or request  |
| 201    | User successfully registered |
| 400    | Validation error             |
| 401    | Invalid login credentials    |
| 409    | Email already registered     |

## 🗄️ Database

SkillBridge uses PostgreSQL as its relational database.

The current authentication module includes a `users` table containing:

- `id`
- `name`
- `email`
- `password`
- `role`
- `created_at`

Passwords are stored as BCrypt hashes rather than plain text.

## 🚀 Getting Started

### Prerequisites

Install the following:

- Java Development Kit
- Maven
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Thol-444/SkillBridge-Frontend.git
```

For the complete project, clone the repository containing both frontend and backend when they are available together.

### 2. Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend development URL:

```text
http://localhost:5173/
```

### 3. Configure PostgreSQL

Create a database named:

```sql
CREATE DATABASE skillbridge_db;
```

Configure your local database credentials in:

`backend/src/main/resources/application.yml`

Example configuration:

```yaml
server:
  port: 8080

spring:
  application:
    name: skillbridge

  datasource:
    url: jdbc:postgresql://localhost:5432/skillbridge_db
    username: postgres
    password: YOUR_LOCAL_PASSWORD
    driver-class-name: org.postgresql.Driver

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true
```

**Security:** Never commit your real database password or other secrets to GitHub.

### 4. Run the Backend

Open a terminal inside the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

Health check:

```text
http://localhost:8080/api/health
```

### 5. Test APIs

Use Postman to test the registration and login endpoints.

Registration:

```text
POST http://localhost:8080/api/auth/register
```

Login:

```text
POST http://localhost:8080/api/auth/login
```

## 🔐 Security

Current security measures:

- BCrypt password hashing.
- Email uniqueness validation.
- Request validation.
- Centralized exception handling.
- Password exclusion from authentication response DTOs.

Planned security enhancements:

- JWT-based authentication.
- Role-based authorization.
- Protected API endpoints.
- Secure payment processing.

## 👩‍💻 Developer

**Nihaarika Tholu**

- GitHub: (https://github.com/Thol-444)
- Live Project: https://skill-bridge-frontend-one-topaz.vercel.app/

---

⭐ If you find SkillBridge interesting, consider giving the repository a star!

**SkillBridge – Where Skills Meet Opportunities.**
