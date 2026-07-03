-- DDL Script for PostgreSQL Database Schema
-- AI Interview Preparation Platform

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(255),
    last_name VARCHAR(255),
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    reset_token VARCHAR(255),
    reset_token_expiry TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resumes (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    file_type VARCHAR(100),
    uploaded_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS resume_analyses (
    id UUID PRIMARY KEY,
    resume_id UUID NOT NULL UNIQUE REFERENCES resumes(id) ON DELETE CASCADE,
    ats_score INTEGER,
    summary TEXT,
    missing_skills TEXT, -- Mapped to TEXT/CLOB storing JSON list of missing skills
    strengths TEXT,      -- Mapped to TEXT/CLOB storing JSON list of strengths
    weaknesses TEXT,     -- Mapped to TEXT/CLOB storing JSON list of weaknesses
    suggestions TEXT,    -- Mapped to TEXT/CLOB storing JSON list of suggestions
    analyzed_at TIMESTAMP NOT NULL
);

CREATE TABLE IF NOT EXISTS interviews (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    job_role VARCHAR(255) NOT NULL,
    difficulty VARCHAR(50) NOT NULL,
    experience_level VARCHAR(50) NOT NULL,
    total_score INTEGER,
    duration_minutes INTEGER,
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS questions (
    id UUID PRIMARY KEY,
    interview_id UUID NOT NULL REFERENCES interviews(id) ON DELETE CASCADE,
    category VARCHAR(50) NOT NULL,
    question_text TEXT NOT NULL,
    model_answer TEXT,
    weight INTEGER NOT NULL,
    order_index INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS answers (
    id UUID PRIMARY KEY,
    question_id UUID NOT NULL UNIQUE REFERENCES questions(id) ON DELETE CASCADE,
    user_answer_text TEXT NOT NULL,
    score INTEGER,
    ai_explanation TEXT,
    ai_suggestion TEXT,
    confidence_score INTEGER,
    submitted_at TIMESTAMP NOT NULL
);

-- Indexing for lookup performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_resumes_user ON resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_interviews_user ON interviews(user_id);
CREATE INDEX IF NOT EXISTS idx_questions_interview ON questions(interview_id);
CREATE INDEX IF NOT EXISTS idx_answers_question ON answers(question_id);
