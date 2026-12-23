# CareerTrack – Job Application Tracker

CareerTrack is a full-stack web application that helps job seekers organize and track their job applications in one place. Users can add, view, update, delete, search, and filter applications, and monitor their progress through a dashboard.

## Features

- **Dashboard:** View total applications and counts by status.
- **Application management:** Create, view, update, and delete job application records.
- **Search:** Find applications by company name.
- **Filter:** Filter applications by status.
- **Validation:** Validate required fields such as company name, job role, application date, and status.
- **Responsive interface:** React-based frontend for managing applications.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Java 21, Spring Boot, Spring Web |
| Database | MySQL 8, Spring Data JPA, Hibernate |
| API | REST |
| Build tool | Maven |
| Version control | Git and GitHub |

## Project Structure

```text
CareerTrack/
├── frontend/                         # React frontend
│   ├── src/
│   │   ├── App.jsx                   # Main application UI and API calls
│   │   ├── App.css                   # Application styles
│   │   └── main.jsx                  # React entry point
│   ├── package.json
│   └── vite.config.js
├── src/main/java/com/careertrack/
│   ├── config/                       # CORS configuration
│   ├── controller/                   # REST API controllers
│   ├── entity/                       # JPA entities
│   ├── exception/                    # Validation error handling
│   └── repository/                   # Data access layer
├── src/main/resources/
│   └── application.properties        # Spring Boot and database configuration
├── .gitignore
├── pom.xml
└── README.md
```

## Prerequisites

Install the following before running the application:

- Java Development Kit (JDK) 21
- MySQL Server 8 or compatible version
- Node.js and npm
- Git (optional, for cloning the repository)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Jothi20305/CareerTrack.git
cd CareerTrack
```

### 2. Create the MySQL database

Start MySQL and run:

```sql
CREATE DATABASE careertrack;
```

The backend connects to the database at `localhost:3306` using the `root` user by default. Update `src/main/resources/application.properties` if your local MySQL username or database URL is different.

### 3. Configure the database password

The application reads the database password from the `DB_PASSWORD` environment variable. Do not put your real database password in `application.properties` or commit it to Git.

The relevant configuration is:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/careertrack
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
```

In Windows PowerShell, set the variable securely in the terminal where you will run the backend:

```powershell
$secure = Read-Host "Enter your MySQL password" -AsSecureString
$env:DB_PASSWORD = [System.Net.NetworkCredential]::new("", $secure).Password
```

### 4. Run the Spring Boot backend

From the project root, in the same PowerShell terminal where `DB_PASSWORD` was set:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

Keep this terminal running while using the frontend.

### 5. Run the React frontend

Open a second terminal and move into the frontend folder:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL shown by Vite, normally:

```text
http://localhost:5173
```

Keep both the MySQL server and the Spring Boot backend running while using CareerTrack.

## REST API Endpoints

The backend exposes the following endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/{id}` | Get an application by ID |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/{id}` | Update an application |
| DELETE | `/api/applications/{id}` | Delete an application |
| GET | `/api/applications/search?company={name}` | Search by company name |
| GET | `/api/applications/filter?status={status}` | Filter by application status |
| GET | `/api/dashboard/stats` | Get dashboard statistics |
| GET | `/api/test` | Check whether the backend is running |

### Application fields

An application record includes:

- `companyName` – company name (required)
- `jobRole` – job role (required)
- `applicationDate` – application date in `YYYY-MM-DD` format (required)
- `status` – application status (required)
- `jobDescription` – optional notes or job description

Supported dashboard status values are `Applied`, `Interview`, `Rejected`, and `Selected`.

### Example: Create an application

Send a `POST` request to `http://localhost:8080/api/applications` with the JSON body:

```json
{
  "companyName": "Example Company",
  "jobRole": "Java Developer",
  "applicationDate": "2026-12-23",
  "status": "Applied",
  "jobDescription": "Entry-level Java Developer role"
}
```

## Configuration Notes

- The frontend is configured to communicate with the backend at `http://localhost:8080`.
- The backend CORS configuration allows the Vite development origin `http://localhost:5173`.
- Hibernate is configured with `spring.jpa.hibernate.ddl-auto=update` for the development database.
- Keep credentials and other secrets out of source control.

## Future Improvements

Potential enhancements include:

- User registration and authentication
- Pagination and sorting
- Application reminders and follow-up dates
- Charts and additional dashboard insights
- Deployment to a cloud hosting platform

## Author

**Jothi T**

- GitHub: [Jothi20305](https://github.com/Jothi20305)

---

If you find this project useful, feel free to explore the code and suggest improvements.
