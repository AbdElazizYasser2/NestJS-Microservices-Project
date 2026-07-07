# Microservices Project with NestJS

This is my **first Microservices project** built with **NestJS** as part of my backend learning journey. The main goal of this project is to understand how microservices communicate, how an API Gateway works, and how to build independent services using NestJS and TCP transport.

The project consists of three services:

- User Service
- Product Service
- Backend Gateway

Communication between the services is implemented using **TCP** through NestJS's built-in microservices transport layer.

## Project Overview

This project is structured to demonstrate the benefits of a **Microservices architecture**. Each service runs independently, manages its own data, and communicates with the others through TCP message patterns. This setup allows for easy scaling, modularity, and separate deployment for each service, making it a solid foundation for more complex applications.

## Microservices Structure

```
                        ┌─────────────────────┐
                        │   Client / Postman    │
                        └──────────┬───────────┘
                                   │ HTTP
                                   ▼
                        ┌─────────────────────┐
                        │   backend-service      │
                        │   (API Gateway)          │
                        │   Port: 3000             │
                        └──────────┬───────────┘
                                   │ TCP
                     ┌─────────────┴─────────────┐
                     ▼                           ▼
          ┌─────────────────────┐     ┌─────────────────────┐
          │   user-service         │     │   product-service      │
          │   Port: 3002            │     │   Port: 3001            │
          └─────────────────────┘     └─────────────────────┘
```

### User Service

Handles all functionalities related to user management:

- Get all users
- Get a single user by ID
- Create a new user
- Update an existing user
- Delete a user

### Product Service

Manages all actions related to products:

- Get all products
- Get a single product by ID
- Create a new product
- Update an existing product
- Delete a product

### Backend Gateway

Acts as a central entry point, exposing REST endpoints and routing requests to the appropriate microservice over TCP. It includes:

- A central API Gateway for routing all client requests
- A communication bridge between the User and Product services
- Centralized error handling for exceptions coming from the microservices (`RpcException`)

## Installation

Clone the repository:

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

Install dependencies for **each service separately**:

```bash
cd backend-service && npm install && cd ..
cd product-service && npm install && cd ..
cd user-service && npm install && cd ..
```

## Usage

Each service must be started independently, in **separate terminals**. Start the microservices first, then the gateway:

```bash
# Terminal 1 — Product Service
cd product-service
npm run start:dev

# Terminal 2 — User Service
cd user-service
npm run start:dev

# Terminal 3 — Backend Gateway
cd backend-service
npm run start:dev
```

| Service          | Port | Protocol |
|-------------------|------|----------|
| backend-service   | 3000 | HTTP     |
| product-service   | 3001 | TCP      |
| user-service      | 3002 | TCP      |

> The `backend-service` depends on the microservices being up and running, so always start `product-service` and `user-service` first.
