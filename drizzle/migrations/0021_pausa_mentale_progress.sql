CREATE TABLE IF NOT EXISTS "pausa_mentale_progress" (
  "id" serial PRIMARY KEY,
  "userId" integer NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE CASCADE,
  "ageGroup" varchar(10) NOT NULL,
  "minutesPerSession" integer NOT NULL,
  "sessionsPerWeek" integer NOT NULL,
  "completedMinutes" jsonb NOT NULL DEFAULT '{}'::jsonb,
  "updatedAt" timestamp NOT NULL DEFAULT now()
);
