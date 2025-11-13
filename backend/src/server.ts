import express, { Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';
import path from 'path';
import {
  User,
  BMICategory,
  BMIRequest,
  BMIResponse,
  SuggestionsRequest,
  SuggestionsResponse,
  SaveUserRequest,
  SaveUserResponse,
  GetUsersResponse,
  HealthCheckResponse,
  SuggestionsMap
} from './types';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

let users: User[] = [];


const dataFile = path.join(__dirname, '../users.json');
if (fs.existsSync(dataFile)) {
  const data = fs.readFileSync(dataFile, 'utf8');
  users = JSON.parse(data) as User[];
}

// Save users to file
function saveUsers(): void {
  fs.writeFileSync(dataFile, JSON.stringify(users, null, 2));
}

// API 1: Calculate BMI
app.post('/api/bmi/calculate', (req: Request<{}, {}, BMIRequest>, res: Response<BMIResponse | { error: string }>): void => {
  const { height, weight } = req.body;

  if (!height || !weight || height <= 0 || weight <= 0) {
    res.status(400).json({ error: 'Invalid height or weight' });
    return;
  }

  const heightInMeters = height / 100;
  const bmiValue = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(2));

  let category: BMICategory;
  if (bmiValue < 18.5) {
    category = 'Underweight';
  } else if (bmiValue < 25) {
    category = 'Normal';
  } else if (bmiValue < 30) {
    category = 'Overweight';
  } else {
    category = 'Obese';
  }

  res.json({ bmiValue, category });
});

// API 2: Get suggestions based on BMI category and activity level
app.post('/api/suggestions', (req: Request<{}, {}, SuggestionsRequest>, res: Response<SuggestionsResponse | { error: string }>): void => {
  const { category, activityLevel } = req.body;

  if (!category) {
    res.status(400).json({ error: 'Category is required' });
    return;
  }

  const suggestions: SuggestionsMap = {
    Underweight: {
      exercises: [
        'Strength training 3-4 times per week',
        'Resistance band exercises',
        'Bodyweight exercises like push-ups and squats',
        'Yoga for flexibility and muscle building'
      ],
      medicines: [
        'Multivitamin supplements',
        'Protein powder (whey or plant-based)',
        'Omega-3 fatty acids',
        'Vitamin D and Calcium supplements',
        'Consult doctor for appetite stimulants if needed'
      ]
    },
    Normal: {
      exercises: [
        'Cardio exercises 30 minutes daily (jogging, cycling)',
        'Strength training 2-3 times per week',
        'Swimming or dancing',
        'Maintain active lifestyle with regular walks'
      ],
      medicines: [
        'Daily multivitamin',
        'Omega-3 supplements for heart health',
        'Stay hydrated - drink 8 glasses of water',
        'No specific medication needed - maintain healthy diet'
      ]
    },
    Overweight: {
      exercises: [
        'Brisk walking 45 minutes daily',
        'Low-impact cardio (swimming, cycling)',
        'Strength training to build muscle',
        'HIIT workouts 2-3 times per week',
        'Increase daily activity levels'
      ],
      medicines: [
        'Green tea extract for metabolism',
        'Fiber supplements',
        'Consult doctor before taking any weight loss supplements',
        'Focus on balanced diet rather than pills',
        'Stay hydrated throughout the day'
      ]
    },
    Obese: {
      exercises: [
        'Start with light walking 20-30 minutes daily',
        'Water aerobics or swimming (low impact)',
        'Chair exercises if mobility is limited',
        'Gradually increase activity as fitness improves',
        'Work with a fitness trainer for personalized plan'
      ],
      medicines: [
        'Consult healthcare provider immediately',
        'May need prescription weight management medication',
        'Blood pressure and cholesterol monitoring',
        'Diabetes screening recommended',
        'Consider working with a nutritionist',
        'Avoid over-the-counter weight loss pills without doctor approval'
      ]
    }
  };

  const result = suggestions[category as BMICategory] || suggestions.Normal;


  let activityNote = '';
  if (activityLevel === 'Sedentary') {
    activityNote = 'Start slowly and gradually increase activity';
  } else if (activityLevel === 'Lightly Active') {
    activityNote = 'Good start! Try to increase intensity gradually';
  } else if (activityLevel === 'Active') {
    activityNote = 'Great! Maintain your current routine';
  } else if (activityLevel === 'Very Active') {
    activityNote = 'Excellent! Focus on balanced nutrition';
  }

  res.json({
    exercises: result.exercises,
    medicines: result.medicines,
    activityNote
  });
});

// API 3: Save user data
app.post('/api/user/save', (req: Request<{}, {}, SaveUserRequest>, res: Response<SaveUserResponse | { error: string }>): void => {
  const { name, age, gender, height, weight, bmiValue, category, activityLevel } = req.body;

  if (!name || !age || !bmiValue || !category) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }

  const newUser: User = {
    id: users.length + 1,
    name,
    age,
    gender,
    height,
    weight,
    bmiValue,
    category,
    activityLevel,
    date: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers();

  res.json({ message: 'User data saved successfully', user: newUser });
});

// API 4: Get all users
app.get('/api/user/all', (_req: Request, res: Response<GetUsersResponse>): void => {
  res.json({ users, count: users.length });
});

// Health check
app.get('/api/health', (_req: Request, res: Response<HealthCheckResponse>): void => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`FitTrack backend server running on http://localhost:${PORT}`);
});
