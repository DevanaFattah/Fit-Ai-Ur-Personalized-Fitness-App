import { z } from 'zod';

export const exerciseSchema = z.object({
  name: z.string().describe("The name of the exercise"),
  sets: z.number().describe("Number of sets"),
  reps: z.string().describe("Number of reps or rep range (e.g., '8-12')"),
  rest_time: z.string().describe("Rest time between sets (e.g., '60s')"),
  video_url_placeholder: z.string().describe("A placeholder URL or search query for the exercise video (e.g., 'https://youtube.com/results?search_query=bench+press')")
});

export const daySchema = z.object({
  day_number: z.number().min(1).max(7),
  is_rest_day: z.boolean(),
  muscle_group: z.string().describe("Target muscle group for the day, or 'Rest' if is_rest_day is true"),
  exercises: z.array(exerciseSchema).describe("List of exercises for the day. Should be empty if is_rest_day is true.")
});

export const weeklyPlanSchema = z.object({
  days: z.array(daySchema).length(7).describe("Exactly 7 days of the weekly workout plan")
});

export type WeeklyPlan = z.infer<typeof weeklyPlanSchema>;
export type DayPlan = z.infer<typeof daySchema>;
export type ExercisePlan = z.infer<typeof exerciseSchema>;
