'use server';

import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
import { weeklyPlanSchema } from '@/lib/workout-schema';
import { db } from '@/lib/firebase-admin';

export async function generateWorkoutPlan(userId: string, context: {
  fitnessLevel: string;
  goal: string;
  equipment: string[];
  missedSessions: string[];
}) {
  try {
    if (!userId) {
      throw new Error("User ID is required");
    }

    // Call Gemini 1.5 Flash to generate the structured plan
    const { object: weeklyPlan } = await generateObject({
      model: google('gemini-3.1-flash-lite-preview'),
      schema: weeklyPlanSchema,
      prompt: `
        You are a world-class AI personal trainer. Generate a 7-day workout split for a user.
        
        User Context:
        - Fitness Level: ${context.fitnessLevel}
        - Goal: ${context.goal}
        - Available Equipment: ${context.equipment.join(', ')}
        - Missed Sessions from last week: ${context.missedSessions.join(', ')}
        
        Rules:
        - Adapt the split to compensate for the missed sessions if relevant.
        - Output strictly matching the provided JSON schema.
        - Provide sensible exercise sets, reps, and rest times.
        - For rest days, set is_rest_day to true, muscle_group to 'Rest', and exercises to an empty array.
        - The video_url_placeholder should be a search query URL (e.g. 'https://www.youtube.com/results?search_query=how+to+barbell+squat').
      `,
    });

    // Save directly to Firestore using firebase-admin
    const userScheduleRef = db.collection('users').doc(userId).collection('schedules').doc('weekly_plan');
    
    await userScheduleRef.set({
      plan: weeklyPlan,
      updatedAt: new Date().toISOString(),
      generatedBy: 'gemini-3.1-flash-lite-preview',
      contextUsed: context
    });

    return { success: true, plan: weeklyPlan };
  } catch (error: any) {
    console.error("Error generating workout plan:", error);
    return { success: false, error: error.message || 'An unknown error occurred while generating the plan.' };
  }
}
