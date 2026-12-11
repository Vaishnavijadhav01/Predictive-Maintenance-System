# AI-Powered Predictive Maintenance System

An intelligent industrial machine monitoring platform designed to monitor machine health, analyze sensor data, identify potential failure risks, and support preventive maintenance.

## Overview

The AI-Powered Predictive Maintenance System aims to reduce unexpected machine breakdowns and improve industrial equipment reliability through data-driven monitoring and predictive maintenance.

The application provides a centralized dashboard to monitor machine conditions, view machine health information, and manage maintenance-related information.

## Features

- **Machine Monitoring:** Monitor industrial machines and their sensor parameters.
- **Machine Management:** Add, view, update, and delete machine records.
- **Dashboard:** View machine information and maintenance statistics.
- **Risk Monitoring:** Display machine risk levels and health scores.
- **Alerts:** View machine alerts and maintenance concerns.
- **Predictions:** Provide a dedicated interface for machine failure-risk information.
- **Reports:** Access maintenance-related dashboard reports.
- **REST APIs:** Backend APIs for machine data management.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Vite |
| Backend | Java, Spring Boot |
| Database | MySQL |
| API Testing | Postman |
| Version Control | Git and GitHub |
| Planned ML Service | Python, Flask, Scikit-learn |

## Project Structure

```text
Predictive-Maintenance-System/
│
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── ml-service/        # Planned ML component
│
├── .gitignore
└── README.md
```

## Backend Setup

1. Install Java 21 and MySQL.
2. Create a MySQL database named `predictive_maintenance`.
3. Configure your database credentials in `application.properties`.
4. Open the backend folder in the terminal.
5. Run:

```bash
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

## Frontend Setup

1. Install Node.js.
2. Open the frontend folder in the terminal.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

Frontend URL:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/machines` | Get all machines |
| GET | `/api/machines/{id}` | Get machine by ID |
| POST | `/api/machines` | Add a machine |
| PUT | `/api/machines/{id}` | Update a machine |
| DELETE | `/api/machines/{id}` | Delete a machine |

## Project Status

The React frontend and Spring Boot backend have been developed. Machine CRUD APIs have been tested using Postman.

The Python machine-learning service and its integration with the backend and frontend are planned as the next development steps.

## Future Enhancements

- Random Forest-based machine failure prediction.
- Real-time IoT sensor integration.
- Remaining Useful Life (RUL) estimation.
- Automated maintenance recommendations.
- Advanced predictive analytics and reporting.

## Author

**Vaishnavi Jadhav**

GitHub: https://github.com/Vaishnavijadhav01

LinkedIn: https://www.linkedin.com/in/vaishnavi-jadhav-2780b8348