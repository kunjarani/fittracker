# FitTrack Backend API

Express.js + TypeScript backend server for FitTrack health recommendation application.

## Installation

```bash
npm install
```

## Running the Server

Development mode (with auto-restart):
```bash
npm run dev         
npm run dev:watch    
```

Production mode:
```bash
npm run build        
npm start           
```

Server runs on: `http://localhost:5000`

> **Note**: The project now uses TypeScript. See [TYPESCRIPT_MIGRATION.md](./TYPESCRIPT_MIGRATION.md) for details.

## API Endpoints

### 1. POST /api/bmi/calculate
Calculate BMI from height and weight.

### 2. POST /api/suggestions
Get exercise and health recommendations.

### 3. POST /api/user/save
Save user BMI data.

### 4. GET /api/user/all
Retrieve all saved user records.

### 5. GET /api/health
Health check endpoint.

## Data Storage

User data is stored in `users.json` file (auto-generated on first save).

## Dependencies

**Runtime:**
- express: Web framework
- cors: Enable CORS
- body-parser: Parse JSON requests

**Development:**
- typescript: TypeScript compiler
- ts-node: Run TypeScript directly
- @types/*: Type definitions for Node.js and Express
- nodemon: Development auto-reload

## Project Structure

```
backend/
├── src/
│   ├── server.ts          # Main server (TypeScript)
│   └── types/
│       └── index.ts       # Type definitions
├── dist/                  # Compiled output (gitignored)
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies & scripts
```
