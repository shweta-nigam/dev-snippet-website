# DevShelf

DevShelf is a modern code snippet management application built with Next.js, TypeScript, MongoDB, and Tailwind CSS. The application enables developers to create, organize, update, and manage code snippets through a clean and responsive interface.

## Overview

Managing reusable code snippets across multiple projects can become difficult over time. DevShelf provides a centralized platform where developers can store and access frequently used code snippets efficiently.

This project demonstrates key Next.js concepts including App Router, API Routes, Server Components, database integration, TypeScript usage, and modern UI development practices.

## Features

* Create new code snippets
* View all saved snippets
* Update existing snippets
* Delete snippets
* Store programming language information
* Add descriptions to snippets
* Responsive user interface
* MongoDB database integration
* RESTful API architecture
* TypeScript support for type safety

## Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS

### Backend

* Next.js API Routes
* MongoDB
* Mongoose

### Development Tools

* ESLint
* npm

## Project Structure

```text
devshelf/
│
├── app/
│   ├── api/
│   │   └── snippets/
│   │       ├── route.ts
│   │       └── [id]/
│   │           └── route.ts
│   │
│   ├── create/
│   │   └── page.tsx
│   │
│   ├── snippets/
│   │   └── page.tsx
│   │
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── SnippetCard.tsx
│   └── SnippetForm.tsx
│
├── lib/
│   └── mongodb.ts
│
├── models/
│   └── Snippet.ts
│
├── services/
│   └── snippetService.ts
│
├── types/
│   └── snippet.ts
│
└── README.md
```

## Database Schema

```typescript
{
  title: string;
  language: string;
  code: string;
  description: string;
  createdAt: Date;
}
```

## Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/devshelf.git
```

### Navigate to the Project Directory

```bash
cd devshelf
```

### Install Dependencies

```bash
npm install
```

## Environment Variables

Create a `.env.local` file in the root directory.

```env
MONGODB_URI=your_mongodb_connection_string
```

## Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and navigate to:

```text
http://localhost:3000
```

## API Endpoints

### Get All Snippets

```http
GET /api/snippets
```

### Create a Snippet

```http
POST /api/snippets
```

### Get a Single Snippet

```http
GET /api/snippets/:id
```

### Update a Snippet

```http
PUT /api/snippets/:id
```

### Delete a Snippet

```http
DELETE /api/snippets/:id
```

## Learning Objectives

This project demonstrates:

* Next.js App Router
* Dynamic Routing
* API Route Handlers
* MongoDB Integration
* Mongoose Models
* CRUD Operations
* TypeScript in Next.js
* Component-Based Architecture
* State Management
* Responsive UI Development

## Future Improvements

* User Authentication
* Search and Filtering
* Syntax Highlighting
* Snippet Categories
* Favorite Snippets
* Dark Mode
* Pagination
* Code Sharing via Public Links
* User Profiles
* Rich Text Descriptions

## Author

Developed as a Next.js learning project to demonstrate full-stack application development using modern web technologies.
