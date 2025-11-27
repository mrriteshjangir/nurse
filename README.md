# Prime Hospital CMS - Nurse Dashboard

A Next.js frontend application for Prime Hospital's nurse dashboard with patient care, appointments, medical records, and attendance tracking.

## Features

- **No Authentication**
  - Direct access to the nurse dashboard (no login / signup)

- **Patients**
  - View and register patients with Indian names and contact details
  - Update basic details and emergency contacts
  - View room/bed availability for admissions

- **Appointments**
  - View today's appointments and follow-up reminders
  - Track cancelled and upcoming appointments

- **Medical Records**
  - View patient-wise reports and doctor's prescriptions
  - Add notes for previous treatments (frontend only)

- **Attendance & Shift Time**
  - Simple day/night shift overview for nurses
  - Monthly attendance snapshot (mock data)

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **Data Persistence**: Browser localStorage

## Color Scheme

- **Primary**: `#0297A7`
- **Secondary**: `#5CC5C3`
- **Tertiary**: `#017786`

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Register a new user or login with existing credentials

## Project Structure

```
nurse/
├── app/
│   ├── dashboard/
│   │   ├── patients/        # Patient management
│   │   ├── appointments/    # Appointment management
│   │   ├── medical-records/ # Medical records view
│   │   └── attendance/      # Attendance & shift time
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
├── lib/
│   ├── context/           # App context for state management
│   ├── mockData.ts        # Initial seed data with Indian names
│   └── localStorage.ts    # localStorage helpers
└── public/                # Static assets
```

## Data

The application comes pre-seeded with realistic Indian dummy data:
- 28 sample patients with Indian names, mobile numbers, and addresses
- Sample appointments (today's, upcoming, and cancelled)
- Room/bed availability status

All data is stored in browser localStorage and persists across sessions.

## Notes

- This is a frontend-only application with no backend or database
- All data operations work with localStorage