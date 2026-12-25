// Every collection under users/{uid}. firestore.rules allows ONLY these names, and export and
// account deletion walk this list. Adding a collection means adding it here AND in firestore.rules.
// tests/collections.test.mjs fails if the two drift apart.

/** Written by Bluetooth and the Android app. Strictly validated; needs stored consent. */
export const WEARABLE = ['heartRate', 'steps', 'sleep'] as const;

/** Written through useRecords (always has createdAt). */
export const APP = [
  'water', 'medications', 'medicationLogs', 'vitals', 'bmi', 'habits', 'workouts', 'meals', 'cycles', 'moods', 'moodCheckins', 'doses',
  'journal', 'emergencyContacts', 'emergencyCard', 'reports', 'bloodRequests', 'achievements', 'streaks', 'chats', 'appointments',
] as const;

/** Written by older code (src/backend). Remove once that code is gone. */
export const LEGACY = ['profile', 'water_intake', 'steps_tracking', 'sleep_tracking', 'vital_stats', 'bmi_records', 'medication_logs'] as const;

export const ALL_COLLECTIONS: readonly string[] = [...WEARABLE, ...APP, ...LEGACY];
