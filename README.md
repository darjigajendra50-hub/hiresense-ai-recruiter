# HireSense AI — End-to-End HR Recruiter Agent

**Live Demo:** https://darjigajendra50-hub.github.io/hiresense-ai-recruiter/

Built for the **SuperKreatives Buildathon** by **Gajendra Darji**.

## Problem Statement
Hiring teams receive hundreds of resumes and spend hours manually screening candidates. **HireSense AI** streamlines the recruiter's end-to-end workflow inside a clean, fast web app.

## Key Features
1. **Batch Resume Screener & Ranker (Core Feature)**
   - Accepts a batch of resumes (`.txt` file uploads or pasted text separated by `---`).
   - Scores and ranks candidates against the target role using weighted logic (`75%` required skills match + `25%` experience match).
   - Displays **clear reasoning** for every pick: matched skills, missing skills to probe in interviews, and shortlist verdicts.

2. **JD → Ready-to-Publish Job Post & Platform Recommender (Additional Feature)**
   - Converts rough Job Description notes into a polished, ready-to-publish job post.
   - Recommends the best platforms to post on (e.g., **Unstop & Internshala**, **LinkedIn Jobs**, **Wellfound**, **Naukri.com**) with clear reasoning.

## How to Run Locally
1. Download or clone this repository.
2. Open `index.html` in any modern web browser (no backend or API key required).
3. Click **"Load Sample Batch (5)"** → **"Analyze & Rank Candidates"** to test instantly.

## Tech Stack
- HTML5, CSS3, Vanilla JavaScript (zero external dependencies, works offline).
