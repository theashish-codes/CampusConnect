# CampusConnect checkpoint (24 Dec 2026)

## Tested and working (after database reset)
- Login
- Student profile with campus ID (Rahul: 24BCS12001)
- Single attendance marking and student summary
- Subject list (Data Structures, CS301, Priya Sharma)
- Admin posts a notice, student sees it

## Now
Building the leave system.
Step 11: create backend/models/Leave.js

## Still to do
1. Leave: controller, routes, connect in server.js, test
2. Complaints
3. Fees
4. Faculty routes (my subjects, bulk attendance)
5. Fix public admin registration and campus ID numbering
6. Frontend: use api/ folder, ProtectedRoute, real data

## Stack
Node, Express, MongoDB backend; React, Vite, Tailwind frontend
Subject model file: models/Subjects.js
Middleware: middleware/authMiddleware.js, roleMiddleware.js
Route file is spelled attendenceRoutes.js


## Fix later
1. Subjects need a course (course → semester → subject)
2. All tabs share one login (localStorage)
3. Backend registration is open to anyone (must be admin only, fix before deploying)
4. Campus ID numbering can repeat after a student is deleted
Leave: block overlapping dates (decide if rejected also blocks)


# CampusConnect checkpoint (25 Dec 2026)

## Done
- Login and protected pages
- Admin: add users, create subjects, post notices
- Student: profile, attendance, apply for leave and see status
- HOD: dashboard with leave approvals

## Next
1. Test: student applies, HOD approves, student sees "approved"
2. Faculty: mark attendance (needs student list and faculty's subjects from backend)
3. Complaints and fees (backend, then frontend)

## Fix later
1. Subjects need a course (course, semester, subject)
2. All tabs share one login (localStorage)
3. Registration API is open to anyone (fix before deploying)
4. Campus ID numbering can repeat after a student is deleted
5. Leave: block overlapping dates
6. HOD should see only their department's leaves
7. /register page is still reachable by typing the URL
8. Check that the faculty member teaches the subject being marked
9. Attendance needs class and period