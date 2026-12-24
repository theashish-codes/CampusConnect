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