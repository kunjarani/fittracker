export interface User {
  id: number;
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  bmiValue: number;
  category: BMICategory;
  activityLevel: ActivityLevel;
  date: string;
}

export type BMICategory = 'Underweight' | 'Normal' | 'Overweight' | 'Obese';

export type ActivityLevel = 'Sedentary' | 'Lightly Active' | 'Active' | 'Very Active';

export interface BMIRequest {
  height: number;
  weight: number;
}

export interface BMIResponse {
  bmiValue: number;
  category: BMICategory;
}

export interface SuggestionsRequest {
  category: BMICategory;
  activityLevel?: ActivityLevel;
}

export interface SuggestionsResponse {
  exercises: string[];
  medicines: string[];
  activityNote: string;
}

export interface SaveUserRequest {
  name: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
  bmiValue: number;
  category: BMICategory;
  activityLevel: ActivityLevel;
}

export interface SaveUserResponse {
  message: string;
  user: User;
}

export interface GetUsersResponse {
  users: User[];
  count: number;
}

export interface HealthCheckResponse {
  status: string;
  timestamp: string;
}

export interface Suggestions {
  exercises: string[];
  medicines: string[];
}

export type SuggestionsMap = {
  [key in BMICategory]: Suggestions;
};
