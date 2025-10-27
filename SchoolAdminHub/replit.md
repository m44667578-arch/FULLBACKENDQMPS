# QMPS - Quaid-e-Millat Public School Management System

A comprehensive full-stack school management system built with React, TypeScript, Express, and PostgreSQL.

## Project Overview

QMPS is a complete school management platform designed to streamline operations for principals, teachers, students, and parents with role-based dashboards and approval workflows.

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- Wouter for routing
- TanStack Query for state management
- Shadcn UI + Tailwind CSS for styling
- Lucide React for icons

**Backend:**
- Node.js + Express
- PostgreSQL (Neon) via Drizzle ORM
- bcrypt for password hashing
- JWT for session management

## Features

### Public Website
- Home page with dynamic student/staff counters
- About Us (history, vision, motive)
- Contact information
- Gallery (images and videos)
- Events listing
- Admission information
- Testimonials (approved by principal)

### Authentication System
- Multi-role signup: Student, Parent, Teacher
- Principal login (pre-seeded account)
- Staff login with School Master Code
- Approval workflow managed by principal
- Auto-generated Student IDs (format: QMPS-CLASS-XXX)

### Principal Dashboard
- Approve/reject user registrations
- Manage all approved users (permanent CRUD)
- Upload/manage gallery items
- Create/manage events
- Approve visitor testimonials
- Upload student results (Excel/images)
- View all system data
- Student count auto-updates on approval/deletion

### Student Dashboard
- View personal results (subject-wise, percentage, position, remarks)
- Check attendance records
- View progress reports
- See home tasks/assignments
- Results filtered by Student ID

### Parent Dashboard
- Multi-child support with selector
- View child's results, attendance, progress reports
- See teacher complaints
- Access comprehensive child performance data

### Teacher Dashboard
- Mark student attendance
- File complaints to parents
- Record student behavioral/academic concerns

## Database Schema

### Users
- Multi-role support (principal, teacher, student, parent)
- Approval workflow
- Auto-generated Student IDs
- Contact information

### Children
- Links parents to students
- Supports multiple children per parent

### Gallery Items
- Images and videos with descriptions
- Uploaded by principal

### Events
- Title, description, media, and dates
- Created by principal

### Testimonials
- Visitor submissions
- Approval workflow
- Role-based (student, alumni, parent, other)

### Results
- Student-specific results
- Subject-wise marks
- Percentage, position, remarks
- Filtered by Student ID

### Attendance
- Daily attendance records
- Status tracking (present, absent, leave, holiday)
- Marked by teachers

### Progress Reports
- Academic strengths and improvements
- Teacher comments
- Term-based tracking

### Home Tasks
- Class-wide assignments
- Subject, description, due dates

### Complaints
- Teacher-to-parent communication
- Student-specific concerns

### System Settings
- Dynamic counters (student count, staff count)
- Configuration values

## Authentication Details

**Principal Account:**
- Email: principalqmps@gmail.com
- Password: principal512@512
- No signup required (pre-seeded)

**Staff Login:**
- School Master Code: QMPS-512&786
- Required for teacher authentication

**Student/Parent Login:**
- Student ID format: QMPS-[CLASS]-[NUMBER]
- Auto-generated upon principal approval

## Key Workflows

### Student Registration Flow
1. Student signs up with details
2. Principal reviews in dashboard
3. Principal approves account
4. Student ID auto-generated
5. Student count increments
6. Student can login and access dashboard

### Parent Registration Flow
1. Parent signs up with children details
2. Links to existing Student IDs or pending students
3. Principal approves account
4. Parent can login and view children's data
5. Multi-child selector in dashboard

### Content Management Flow
1. Principal uploads gallery/events/results
2. Changes are permanent in database
3. Public website updates immediately
4. Delete operations are permanent

### Result Upload & Display Flow
1. Principal uploads results via Excel/images or manual entry
2. System stores with Student ID linkage
3. Students see only their own results
4. Parents see their children's results
5. Subject-wise breakdown with percentages

## Development

**Start Application:**
```bash
npm run dev
```

**Database Management:**
```bash
npm run db:push  # Push schema changes
```

**Project Structure:**
- `/client/src/pages` - Public and auth pages
- `/client/src/pages/dashboards` - Role-based dashboards
- `/client/src/components` - Reusable components
- `/client/src/components/principal` - Principal-specific components
- `/server` - Express backend
- `/shared` - Shared types and schemas

## Design System

**Colors:**
- Primary: Blue (professional, trustworthy)
- Accent: Light blue
- Background: White/Dark mode support
- Semantic colors for success, warning, error

**Typography:**
- Primary: Inter (UI elements)
- Secondary: Merriweather (headlines)

**Components:**
- Shadcn UI component library
- Consistent spacing and elevation
- Responsive design for all screen sizes

## Recent Changes

### 2025-10-27: Initial Implementation
- Complete schema design with all tables and relations
- Frontend implementation for all public pages
- Role-based dashboard components
- Authentication system with approval workflow
- Principal management components
- Student, parent, and teacher dashboards
- Responsive design with Shadcn UI
- SEO optimization with meta tags
