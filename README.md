# EduReach – AI-Powered Education Platform

EduReach is a full-stack education platform designed to help students explore educational opportunities, access information, and connect with learning resources through an interactive web experience.

The platform combines a modern React frontend with a Node.js backend and AI-powered conversational capabilities, including voice interaction and Retrieval-Augmented Generation (RAG).

## Key Features

### 1. Interactive Education Platform
- Modern, responsive user interface.
- Dedicated sections for courses, mentors, achievements and events.
- Student-focused content and navigation.
- Login and signup functionality.

### 2. AI-Powered Voice Assistant – Vapi Web SDK
- Integrated Vapi Web SDK for browser-based voice interactions.
- Enables users to interact with an AI voice assistant directly through the website.
- Voice interaction functionality through a dedicated frontend component.
- Backend integration for handling Vapi-related operations.

### 3. AI Chatbot with RAG
- Integrated conversational interface.
- Retrieval-Augmented Generation (RAG) architecture.
- Uses a dedicated knowledge base to provide context-aware responses.
- Backend knowledge-document model and retrieval service.

### 4. Authentication System
- User registration and login.
- JWT-based authentication.
- Protected backend routes.
- Password hashing utilities.

### 5. Backend Architecture
- REST API architecture using Node.js and Express.
- Modular controllers, routes, middleware and services.
- Centralized error-handling middleware.
- Database configuration and user models.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | CSS |
| Backend | Node.js, Express.js, TypeScript |
| Authentication | JWT |
| AI Voice | Vapi Web SDK |
| AI Chat | RAG architecture |
| Database | Configured through backend database layer |
| API Communication | REST APIs |

## Project Structure

```text
EduReach/
│
├── edureach-platform/
│   └── client/
│       ├── src/
│       │   ├── components/
│       │   ├── context/
│       │   ├── pages/
│       │   ├── services/
│       │   └── data/
│       └── package.json
│
└── server/
    ├── knowledge-base/
    ├── src/
    │   ├── config/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   ├── services/
    │   └── utils/
    └── package.json
```

## Getting Started

### Prerequisites
- Node.js
- npm
- Git
- Required database service
- Vapi account and API credentials

### 1. Clone the Repository

```bash
git clone https://github.com/vaibhav14552/edu-reach.git
cd edu-reach
```

### 2. Setup Frontend

```bash
cd edureach-platform/client
npm install
```

Create a `.env` file using the environment variables required by the frontend configuration.

Start the development server:

```bash
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file containing the required backend configuration, database credentials, JWT secret and Vapi credentials.

Start the backend using the development script configured in `package.json`.

## Environment Configuration

Keep API keys, database credentials, JWT secrets and other sensitive values in environment variables.

Never commit `.env` files or expose private API credentials in the frontend.

## Future Improvements

- Enhanced AI-powered student assistance.
- Improved contextual retrieval and knowledge-base management.
- More personalized student experiences.
- Additional educational integrations.

## Author

**Vaibhav Solankar**

GitHub: https://github.com/vaibhav14552

---

*EduReach – Making educational guidance more accessible through technology and AI.*
