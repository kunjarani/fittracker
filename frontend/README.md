# FitTrack Frontend

React application for FitTrack health recommendation system.

## Installation

```bash
npm install
```

## Running the App

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

App runs on: `http://localhost:3000`

## Components

- **App.jsx**: Main application with tab navigation
- **UserForm.jsx**: Input form for user details
- **Results.jsx**: Display BMI results and recommendations
- **History.jsx**: Show past records with chart visualization

## Features

- Form validation
- API integration with Axios
- Loading and error states
- Responsive design
- BMI trend charts using Recharts
- Tab-based navigation

## Dependencies

- react: UI library
- axios: HTTP client
- recharts: Chart library
- vite: Build tool

## Configuration

Backend API URL is set to `http://localhost:5000/api` in component files.
Update this if your backend runs on a different port.
