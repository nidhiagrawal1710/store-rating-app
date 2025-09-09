# Store Rating App

A full-stack web app built with:
- **Backend:** Express.js + PostgreSQL
- **Frontend:** React.js
- **Auth:** JWT (User, Store Owner, Admin roles)

## Features
- User signup/login
- Role-based dashboards
- Store rating system with avg ratings
- Admin can add users & stores
- Store owners can see ratings on their store

## Database Setup

1. Create the database in PostgreSQL:

createdb store_rating_app

## Run Locally
```bash
cd backend
npm install
npm run dev

cd frontend
npm install
npm start
