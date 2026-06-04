# Product Management System

A modern Product Management application built using React, Electron.js, ASP.NET Core Web API, PostgreSQL, and Entity Framework Core.

## Features

### Authentication & Authorization

- JWT Authentication
- Protected Routes
- Automatic Token Validation
- Auto Logout on Token Expiration
- Axios Interceptors for Token Handling

### Product Management

- Add Product
- Update Product
- Delete Product
- View Product List
- Product Inventory Management
- Product Statistics Dashboard

### Dashboard

- Total Products
- Total Inventory Value
- Low Stock Products
- Total Units Available
- Recent Activity Tracking

### UI Features

- Dark Mode / Light Mode
- Responsive Design
- Modal-Based Forms
- Reusable Components
- Loading Indicators
- Toast Notifications
- Confirmation Dialogs
- Dynamic Data Table

### Architecture

- Custom React Hooks
- Context API
- useReducer for Form State Management
- Reusable UI Components
- Feature-Based Folder Structure
- Axios API Client
- JWT Utilities

## Tech Stack

### Frontend

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Toastify
- React Icons
- Electron.js
- Zod

### Backend

- ASP.NET Core Web API (.NET 9)
- Entity Framework Core
- JWT Authentication

### Database

- PostgreSQL

## Project Structure

```text
src
├── api
├── components
│   ├── products
│   └── ui
├── contexts
├── hooks
├── pages
├── services
├── utils
├── constants
└── validations
```

## Setup Instructions

### 1. Clone Repository

```bash
git clone <https://github.com/yuvaspravin/product_management>
```

---

## Backend Setup

Navigate to:

```bash
ProductManagementAPI
```

Install dependencies:

```bash
dotnet restore
```

Run migrations/database setup.

Start API:

```bash
dotnet run
```

API runs on:

```text
http://localhost:5174
```

---

## Database Setup

Create database:

```sql
CREATE DATABASE product_management;
```

Execute:

```text
database/schema.sql
```

---

## Frontend Setup

Navigate to:

```bash
product-management-ui
```

Install packages:

```bash
npm install
```

Run application:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## Electron Setup

Run desktop application:

```bash
npm run electron
```

---

## Login Credentials

Example:

```text
Username: admin
Password: admin123
```

Update according to the records available in your users table.

---

## Key Concepts Implemented

- JWT Authentication
- Authorization
- Context API
- Custom Hooks
- Axios Interceptors
- React 19 Hooks
- useReducer
- useMemo
- useCallback
- Reusable Component Architecture
- Protected Routes
- Theme Management
- Dashboard Analytics
- PostgreSQL Integration
- Entity Framework Core

## Future Enhancements

- Search
- Pagination
- Product Filters
- Product Sorting
- Role-Based Access Control
- Refresh Tokens
- Audit Logs
- Export to Excel/PDF
- Docker Support

## Author

Yuvas Pravin
