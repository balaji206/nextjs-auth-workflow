# UI Component Plan – NextJS LMS Project

## Overview
This project uses Next.js (App Router) and Tailwind CSS to build a Learning Management System with reusable UI components, dashboard layouts, and authentication flow.

---

## 1. Reusable Components

### **LessonCard**
- Displays lesson or course information
- Reusable for student, tutor, and admin dashboards
- Props: title, description, tutor, duration

### **Navbar**
- Visible on all dashboard pages
- Contains navigation links and user controls
- Responsive: collapses on mobile

---

## 2. Layout Components

### **Main Layout (layout.js in /app)**
- Applies global Navbar and structure
- Wraps all pages using `<Providers>` for authentication

---

## 3. Page-Level Components

### **Sign In Page**
- Located at: `app/signin/page.js`
- Contains:
  - Email input
  - Password input
  - Sign In button
  - Uses global Input + Button styling

### **Dashboard Page**
- Located at: `app/dashboard/page.js`
- Displays:
  - Welcome text
  - Cards (LessonCard)
  - Navigation to roles

### **Student Dashboard**
- `app/student_dashboard/page.js`
- Shows student lessons using LessonCard

### **Tutor Dashboard**
- `app/tutor_dashboard/page.js`
- Displays tutor-specific content

---

## 4. Folder Structure (Current Project)


nextjs_auth_workflow/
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
├ └── globals.css
├── .env.local
├── package.json
└ README.md
└──ui-plan.md


---

## 5. Responsiveness Strategy
- Tailwind utility classes
- Navbar collapses on mobile
- Cards stack vertically on smaller screens
- Dashboard grid uses:
  - `grid-cols-1` (mobile)
  - `md:grid-cols-2`
  - `lg:grid-cols-3`

---

## 6. Goals for This Phase
- Build structural UI skeleton
- Ensure reuse and consistency
- Prepare layout for future course features
- Keep code modular and scalable

---

# End of Document







