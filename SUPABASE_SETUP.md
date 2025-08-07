# Supabase Setup Guide

## 1. Create Environment File

Create a `.env` file in the root directory with your Supabase credentials:

```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 2. Get Your Supabase Credentials

1. Go to your Supabase project dashboard
2. Navigate to Settings > API
3. Copy your Project URL and anon/public key
4. Paste them in the `.env` file

## 3. Your Database Schema

Your database already has the correct schema:

```sql
-- Users table with auto‑incrementing integer ID
CREATE TABLE public.users (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name         TEXT    NOT NULL,
  email        TEXT    NOT NULL UNIQUE,
  age          INTEGER,
  education    TEXT,
  created_at   TIMESTAMPTZ DEFAULT now()
) TABLESPACE pg_default;

-- Assessment results table with matching integer IDs
CREATE TABLE public.assessment_results (
  id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id      INTEGER NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  holland_code VARCHAR(3)   NOT NULL,
  riasec_scores JSONB       NOT NULL,
  created_at   TIMESTAMPTZ  DEFAULT now()
) TABLESPACE pg_default;
```

## 4. Configure Row Level Security (Optional)

If you want to enable RLS for security:

```sql
-- Enable RLS on both tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_results ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access on users" ON users
  FOR SELECT USING (true);

CREATE POLICY "Allow public read access on assessment_results" ON assessment_results
  FOR SELECT USING (true);
```

## 5. Start the Application

```bash
npm start
```

The application will now connect to your Supabase database and display both users and assessment results in separate tabs.

## Features

- **Dual Table View**: Toggle between Users and Assessment Results
- **Search**: Search across name, email, education for users; Holland code and user ID for assessments
- **Filtering**: Filter by education level, age range, Holland codes
- **Sorting**: Sort by any column
- **RIASEC Scores**: Display JSONB assessment scores in readable format
- **Responsive Design**: Works on all devices

## Troubleshooting

- **Environment variables not found**: Make sure your `.env` file is in the root directory
- **Connection errors**: Verify your Supabase URL and key are correct
- **Table not found**: Ensure your tables match the schema above
- **Permission errors**: Check your RLS policies if enabled
- **JSONB display issues**: The RIASEC scores are displayed as "R: 5, I: 3, A: 4, S: 6, E: 2, C: 1" format 