# Head Start Academy (HSAcademy)

An online math exam system built with Next.js and Supabase, providing a comprehensive platform for students to take exams and administrators to manage exam content.

## 🚀 Live Demo

**Production URL:** https://online-math-exam.vercel.app

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Project Structure](#project-structure)
- [Authentication Flow](#authentication-flow)
- [Key Features](#key-features)
- [Development](#development)
- [Deployment](#deployment)
- [Database Schema](#database-schema)
- [Important Notes](#important-notes)
- [Future Improvements](#future-improvements)

## ✨ Features

### Student Features
- **Authentication**: Google OAuth and email-based login
- **Profile Management**: Create and manage student profiles with auto-generated student IDs
- **Exam Dashboard**: View available exams and exam history
- **Exam Taking**: Complete exam flow with instructions, timing, and submission
- **Exam Review**: Review completed exams and answers
- **Retake Exams**: Ability to retake exams with attempt tracking

### Admin Features
- **Exam Management**: Create, edit, and publish exams
- **Question Management**: Add and manage exam questions
- **User Profiles**: View and manage student profiles
- **Results Tracking**: Monitor exam attempts and results

## 🛠 Tech Stack

- **Framework**: Next.js 16.0.3 (App Router)
- **Language**: JavaScript (NOT TypeScript)
- **Database & Auth**: Supabase (free tier)
- **Styling**: Tailwind CSS 4
- **Deployment**: Vercel
- **Authentication**: Google OAuth with PKCE flow

### Critical Package Versions

```json
{
  "@supabase/supabase-js": "^2.45.4",
  "next": "16.0.3",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

## 📦 Prerequisites

- Node.js 18+ and npm
- Supabase account (free tier works)
- Google OAuth credentials (for Google login)
- Vercel account (for deployment)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd HSAcademy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase**
   - Create a new Supabase project
   - Run the migration files in the `migrations/` directory
   - Configure Row-Level Security (RLS) policies
   - Set up Google OAuth provider in Supabase dashboard

5. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## ⚙️ Configuration

### Supabase Setup

1. **Redirect URLs**: Configured in code (overrides Supabase dashboard)
   - Uses `/auth-subsystem/google/callback` for Google OAuth
   - Configured via `redirectTo` option in `signInWithOAuth()` calls

2. **Row-Level Security (RLS)**: Enabled on all tables
   - Users can only read/update their own profile
   - Students can only access their own exam attempts

### Google OAuth

1. Create OAuth credentials in Google Cloud Console
2. Add authorized redirect URIs:
   - `http://localhost:3000/auth-subsystem/google/callback` (development)
   - `https://online-math-exam.vercel.app/auth-subsystem/google/callback` (production)
3. Configure in Supabase Authentication settings

## 📁 Project Structure

```
HSAcademy/
├── migrations/              # Database migration files
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── admin-subsystem/ # Admin portal
│   │   ├── auth-subsystem/  # Authentication flows
│   │   │   ├── google/      # Google OAuth callback
│   │   │   ├── email/       # Email authentication
│   │   │   └── user-welcome/# Welcome/login selection
│   │   ├── exam-subsystem/  # Exam taking system
│   │   │   └── [id]/        # Dynamic exam routes
│   │   └── student-subsystem/# Student dashboard
│   ├── components/          # React components
│   │   └── UI/              # Reusable UI components
│   ├── hooks/               # Custom React hooks
│   │   ├── useExams.js
│   │   ├── useRuntimeError.js
│   │   └── useSession.js
│   └── lib/                 # Utility functions
│       ├── supabaseClient.js
│       ├── generateStudentId.js
│       └── utils.js
├── package.json
├── next.config.mjs
└── README.md
```

## 🔐 Authentication Flow

1. **Landing Page** (`/`) → Clears auth state and redirects to welcome
2. **User Welcome** (`/auth-subsystem/user-welcome`) → Choose new/returning student
3. **Authentication**:
   - **Google OAuth** → `/auth-subsystem/google/callback`
   - **Email Login** → `/auth-subsystem/email/verify`
4. **Profile Check**:
   - New user → `/auth-subsystem/profile-create`
   - Returning user → `/student-subsystem`

### Sign Out Flow

- API route: `src/app/api/auth/signout/route.js`
- Uses public `createClient` + manual deletion of `sb-access-token` and `sb-refresh-token` cookies
- Works reliably with App Router PKCE flow

## 🎯 Key Features

### Student Dashboard

**New Users:**
- Profile form with fields: `full_name`, `date_of_birth`, `school`, `grade`
- Auto-generated `student_id` via `generateStudentId()`
- Email confirmation message

**Returning Users:**
- Welcome screen displaying:
  - Full name
  - Student ID
  - School and grade
  - Age (dynamically calculated from `date_of_birth`)
- Available exams loaded from database
- Exam history with attempt tracking

### Exam System

- **Overview**: Exam details and instructions
- **Instructions**: Pre-exam instructions and rules
- **Run**: Active exam taking interface
- **Review**: Post-exam review of answers
- **Complete**: Exam completion confirmation
- **Retake**: Ability to retake exams with attempt numbering

### Admin System

- **Exam Management**: Create, edit, and publish exams
- **Question Management**: Add questions with multiple choice options (A-E)
- **User Management**: View and edit student profiles
- **Results**: Monitor exam attempts and scores

## 💻 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run dev:clean    # Clean .next and start dev server
```

### Custom Hooks

- **`useExams`**: Fetches published exams (only if profile is complete)
- **`useSession`**: Manages authentication session state
- **`useRuntimeError`**: Handles runtime error capture and display

### Utility Functions

- **`generateStudentId()`**: Generates unique student IDs
- **`calculateAge()`**: Calculates age from date of birth (client-side only)
- **`supabaseClient`**: Configured Supabase client instance

## 🚢 Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy automatically on push to main branch

### Environment Variables

Ensure these are set in your deployment environment:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 🗄 Database Schema

### Profiles Table

```sql
Fields:
- id (UUID, references auth.users)
- full_name (text)
- date_of_birth (date)
- school (text)
- grade (text)
- student_id (text, unique)
- role (text, default 'student')
- created_at (timestamp)
- updated_at (timestamp)
```

**RLS Policy**: Users can read/update only their own profile

### Exams / Questions / Exam Attempts / Student Answers

- All tables created with proper foreign key references
- RLS enabled for student data security
- `role` defaults to 'student' for new users
- `attempt_number` tracks multiple exam attempts

## ⚠️ Important Notes

### PKCE + App Router

- **Never** use `createServerComponentClient` with PKCE → breaks session handling
- **Only** use `createClient` in client components for PKCE flow

### Sign-Out Implementation

- **Do not** use `createRouteHandlerClient + cookies` → causes `nextCookies.get is not a function`
- **Use** public `createClient` + manual cookie deletion (reliable approach)

### RLS Policies

- Infinite recursion can occur if you reference the table in `WITH CHECK` improperly
- **Solution**: Use `(auth.uid() = id)` with check `(auth.uid() = id)` only

### Dynamic Calculations

- Calculate age from `date_of_birth` on client side
- **Do not** store age in database (always calculate dynamically)

### File Naming

- Watch case sensitivity: `generateStudentId.js` vs `generateStudentID.js`
- Aliases `@/lib/...` must match file names exactly

### Line Endings

- On Windows, LF → CRLF warnings are harmless
- Recommended: `git config --global core.autocrlf input` for cross-platform consistency

## 🔮 Future Improvements

- [ ] Complete exam engine implementation (full question handling, timing, scoring)
- [ ] Enhanced admin panel (publish exams, view detailed results)
- [ ] Email verification and notifications
- [ ] Responsive styling improvements
- [ ] Unit tests for profile and exam logic
- [ ] Exam analytics and reporting
- [ ] Question bank management
- [ ] Exam scheduling and availability windows

## 📝 License

[Add your license information here]

## 👥 Contributing

[Add contribution guidelines if applicable]

---

**Last Updated**: 2025

**Status**: Active Development
