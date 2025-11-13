# FitTrack - Quick Start Guide

Do a git clone :  git clone https://github.com/kunjarani/fittracker.git

## Step-by-Step Setup

### 1. Install Backend

Open terminal/command prompt:

```bash
cd fittracker/backend
npm install
npm start
```

✅ Backend should now be running on http://localhost:5000

### 2. Install Frontend

Open a NEW terminal/command prompt:

```bash
cd fittracker/frontend
npm install
npm run dev
```

✅ Frontend should now be running on http://localhost:3000

### 3. Use the App

1. Open browser and go to: http://localhost:3000
2. Fill in the form with your details
3. Click "Calculate BMI"
4. View your personalized recommendations
5. Check the "History" tab to see past records

## Testing the APIs

You can test the backend APIs using tools like Postman or curl:

### 2. Get Suggestions
**Endpoint:** `POST /api/suggestions`

**Request Body:**
```json
{
  "category": "Normal",
  "activityLevel": "Active"
}
```

**Response:**
```json
{
  "exercises": [
    "Cardio exercises 30 minutes daily (jogging, cycling)",
    "Strength training 2-3 times per week",
    "Swimming or dancing",
    "Maintain active lifestyle with regular walks"
  ],
  "medicines": [
    "Daily multivitamin",
    "Omega-3 supplements for heart health",
    "Stay hydrated - drink 8 glasses of water",
    "No specific medication needed - maintain healthy diet"
  ],
  "activityNote": "Great! Maintain your current routine"
}
```

### 3. Save User Data
**Endpoint:** `POST /api/user/save`

**Request Body:**
```json
{
  "name": "John Doe",
  "age": 30,
  "gender": "M",
  "height": 170,
  "weight": 70,
  "bmiValue": 24.22,
  "category": "Normal",
  "activityLevel": "Active"
}
```

**Response:**
```json
{
  "message": "User data saved successfully",
  "user": {
    "id": 1,
    "name": "John Doe",
    "age": 30,
    "gender": "M",
    "height": 170,
    "weight": 70,
    "bmiValue": 24.22,
    "category": "Normal",
    "activityLevel": "Active",
    "date": "2025-01-15T10:30:00.000Z"
  }
}
```

### 4. Get All Users
**Endpoint:** `GET /api/user/all`

**Response:**
```json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "age": 30,
      "gender": "M",
      "height": 170,
      "weight": 70,
      "bmiValue": 24.22,
      "category": "Normal",
      "activityLevel": "Active",
      "date": "2025-01-15T10:30:00.000Z"
    }
  ],
  "count": 1
}

