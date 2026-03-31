# AI Lead Manager

A web application designed to manage and search for business leads using n8n automation and a MERN stack (MongoDB, Express, React, Node.js).

## GitHub Repository
[Ai_lead_manager](https://github.com/RajJadav023/Ai_lead_manager.git)

## Features
- Search for business leads by keyword.
- Integration with n8n for automated lead fetching.
- MongoDB for persistent storage of lead data.
- Responsive React frontend.

## Prerequisites
- Node.js installed.
- MongoDB running locally or a cloud instance (e.g., MongoDB Atlas).
- n8n instance for webhooks.

## Getting Started

### Backend Setup
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Update the `N8N_WEBHOOK_URL` and `MONGODB_URI` in the `.env` file with your production/local credentials.
5. Start the server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Update `VITE_API_URL` if your backend is running on a different port.
5. Start the development server:
   ```bash
   npm run dev
   ```

## License
MIT
