# LanguageBuddy LMS

A full-stack language learning platform built using **Next.js**, **MongoDB**, **NextAuth.js**, and **Tailwind CSS**.  
The goal of LanguageBuddy is to help learners practice vocabulary, grammar, pronunciation, and track learning progress.

---

## 🌟 Features

- User Authentication using **NextAuth.js**
- Role-based dashboards (Student & Tutor)
- Interactive vocabulary lessons
- Progress tracking system
- Reusable UI components (Navbar, LessonCard)
- Clean and responsive UI using **Tailwind CSS**

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Authentication:** NextAuth.js (Credentials Provider)
- **Database:** MongoDB with Mongoose
- **Styling:** Tailwind CSS
- **Language:** JavaScript

---

## 📁 Folder Structure

lms-project/
├── app/
│ ├── signin/
│ │ └── page.js
│ ├── student_dashboard/
│ │ └── page.js
│ ├── tutor_dashboard/
│ │ └── page.js
│ ├── api/
│ │ └── auth/[...nextauth]/route.js
│ ├── layout.js
│ └── page.js
├── components/
│ ├── Navbar.js
│ └── LessonCard.js
├── utils/
│ └── provider.js
├── public/
├── styles/
├── .env.local
├── package.json
└── README.md


---

## 🚀 Setup Instructions

```bash
# Clone the repository
git clone https://github.com/yourusername/languagebuddy-lms.git

cd languagebuddy-lms

# Install dependencies
npm install

# Run the development server
npm run dev

### 🔐 Environment Variables
Create a .env.local file at the root:

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key_here
MONGODB_URI=your_mongo_connection_string

## 📌 Pages Implemented
#### ✔ Login Page

Located at: app/signin/page.js
Uses signIn() from NextAuth.

#### ✔ Dashboard Page

Located at:

app/student_dashboard/page.js

app/tutor_dashboard/page.js

Displays user session data using useSession().

### 📘 Project Kickoff Summary

Goal: Build a complete LMS for language learners & tutors

Modules Planned:

- Authentication + Role Handling

- Course Management (Tutor)

- Vocabulary Lessons

- Progress Tracking

- Student Dashboard

- Tutor Dashboard

Team Tools: GitHub repo, Trello/Notion for tracking, Figma for UI