/*
  # Create users table for Nexus AI Automation Platform

  1. New Tables
    - `users`
      - `id` (uuid, primary key) - Unique identifier for each user
      - `firebase_uid` (text, unique, not null) - Firebase authentication user ID
      - `email` (text, not null) - User's email address
      - `subscription_tier` (text, default 'starter') - User's subscription level
      - `created_at` (timestamptz, default now()) - Account creation timestamp

  2. Security
    - Enable RLS on `users` table
    - Add policy for users to read their own data
    - Add policy for users to update their own data
    - Add policy for users to insert their own data during registration

  3. Indexes
    - Unique index on firebase_uid for fast lookups
    - Index on email for queries
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  firebase_uid text UNIQUE NOT NULL,
  email text NOT NULL,
  subscription_tier text DEFAULT 'starter' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (firebase_uid = auth.jwt()->>'sub');

CREATE POLICY "Users can insert own data"
  ON users
  FOR INSERT
  TO authenticated
  WITH CHECK (firebase_uid = auth.jwt()->>'sub');

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (firebase_uid = auth.jwt()->>'sub')
  WITH CHECK (firebase_uid = auth.jwt()->>'sub');

CREATE INDEX IF NOT EXISTS users_firebase_uid_idx ON users(firebase_uid);
CREATE INDEX IF NOT EXISTS users_email_idx ON users(email);