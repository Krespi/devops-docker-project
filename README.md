# DevOps Docker Project

## Author
Lotan Krespi  

## Course
DevOps Fundamentals – Final Project  

---

# Project Overview

This project demonstrates a basic DevOps workflow including:

- Git version control with branching strategy
- Docker containerization using Ubuntu Linux
- Volume management (data persistence)
- Port mapping and container deployment
- CI/CD pipeline design (theoretical)

The goal of this project is to simulate how a startup company automates the process of delivering code from development to production.

---

# Project Structure
devops-docker-project/
│
├── app.js
├── package.json
├── package-lock.json
├── Dockerfile
├── .gitignore
└── README.md


---

# Git Workflow

- A public GitHub repository was created.
- Development was performed on a feature branch:

  setup-docker/feature

- Multiple commits were made with clear commit messages.
- Code was pushed to GitHub.
- A Pull Request was created and merged into the main branch.

This simulates a modern team development workflow.

---

# Docker Implementation

## Base Image

The container is based on:

ubuntu:22.04

Node.js version 20 was installed using NodeSource to ensure compatibility with Express.

---

## Dockerfile Responsibilities

The Dockerfile performs the following actions:

- Updates the Ubuntu system packages
- Installs Node.js
- Creates a non-root user for security
- Sets a working directory
- Copies application files
- Installs dependencies
- Exposes port 3000
- Runs the application

---

# How to Run the Project

## 1. Build Docker Image

```bash
docker build -t devops-app .
docker run -d --name devops-app -p 3000:3000 -v ${PWD}\data:/app/data devops-app
docker ps

Open in browser:

http://localhost:3000

Test endpoint:

http://localhost:3000/hit

CI/CD Pipeline (Theoretical Architecture)

Pipeline Flow:

Developer pushes code to GitHub (main branch)

Jenkins detects changes via Webhook or Poll SCM

Build stage: Docker image is created

Test stage: Application endpoint validation

Image is pushed to Docker Registry

Deploy stage: Container is executed on production server

Application runs on port 3000

This automated pipeline reduces manual effort and improves reliability.

Security Considerations

The container runs as a non-root user

Application dependencies are installed inside the container

The application runs in an isolated Linux environment

Persistent data is managed using Docker volumes

Reflection

The main technical challenge in this project was ensuring compatibility between Ubuntu and Node.js inside Docker.
Installing the correct Node version was necessary to avoid runtime errors.

This project provided hands-on experience in containerization, Linux environment configuration, and CI/CD architecture design.

Technologies Used

Ubuntu 22.04

Node.js 20

Express.js

Docker

Git & GitHub

Jenkins (conceptual integration)

Repository

https://github.com/Krespi/devops-docker-project