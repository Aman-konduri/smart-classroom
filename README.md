# Polar · Smart Classroom Dashboard

A teacher dashboard for a college classroom. The React frontend works with synthetic data in the browser. It does not send information to a college, ESP32, or MQTT broker.

## Run locally

Use Node.js 22.12+ or 24 and npm.

```bash
git clone https://github.com/Aman-konduri/smart-classroom.git
cd smart-classroom
npm install && npm run dev
```

Open the local URL printed by Vite. Choose **Use Demo Credentials**, then **Sign In**.

| Demo teacher | Password |
| --- | --- |
| teacher@college.edu | demo1234 |

The mock login rejects other accounts. The browser stores a demo session, preferences, notices and room state under keys beginning with `polar.v1.`. Logout clears the session. Clear the site's browser storage to restore the original dataset. The contact email in Settings has no effect on login.

**Use synthetic data only.** Anyone with the demo password or access to browser storage can simulate a signed-in teacher. Enforce roles and classroom permissions on the server before connecting real records or devices.

## Walkthrough

1. **Overview** shows the classroom's live readings, active devices, attendance and one-hour charts. Samples arrive every four seconds. Occupancy measures people in the room. The student count includes late check-ins, while the attendance card separates on-time and late arrivals.
2. **Attendance** shows the selected course and date. Search, sort and filter the roster. Export CSV includes the visible results in the selected order. The chart counts both on-time and late arrivals.
3. **Energy** shows day, trailing week and four-week reporting windows. The tariff is a demo assumption of ₹8.50/kWh. Hourly profiles and comparisons are simulated.
4. **Notices** supports creation, editing, pinning and confirmed deletion. The notification bell reflects announcements and threshold alerts.
5. **Control** has eight lights, six fans, shared fan speed and master controls. To demonstrate auto-off, choose **IoT Lab**, save a zero-minute delay in Settings, then turn on a light with Auto mode enabled. Switch to CS-301 to demonstrate normal occupied-room controls.
6. **Settings** changes the classroom limits, teacher contact profile and notification preferences. Reset discards unsaved edits. Theme is also available in the top bar.

Sensor history and auto-off timers run for the open room during a session. Reloading or switching rooms restarts the simulation. No background automation runs after the app closes.

## Project layout

| Path | Responsibility |
| --- | --- |
| `src/components/layout` | Protected routes, top bar, sidebar and mobile drawer |
| `src/components/ui` | Cards, charts, switches, dialogs, feedback and 3D scene |
| `src/pages` | Login and six dashboard views |
| `src/context`, `src/hooks` | Teacher session, classroom state, sensor subscription, theme and toasts |
| `src/services` | Adapter functions for authentication, storage, classrooms, attendance, telemetry, notices and controls |
| `src/data` | The demo teacher, generated rosters, classroom fixtures, sample history and analytics |
| `src/utils` | Validation, CSV serialization, date and value formatting |
| `public` | Local landscape, ice texture and Polar logo |

React 18, Vite, React Router 6, Tailwind CSS, Framer Motion, Recharts, Lucide, Three.js, React Three Fiber and Drei. The landscape and texture are original AI-generated assets packaged locally. Fonts are bundled via Fontsource. The 3D scene loads on Login and Overview only. Reduced motion and unavailable WebGL use a still image.

## Verification and deployment

```bash
npm test
npm run build
npm run preview
```

The automated suite covers pure services and a React integration flow in jsdom. An additional Playwright suite for desktop and phone sizes is available with `npx playwright install chromium` followed by `npm run test:e2e`. Stop other Vite servers on port 5173 before running it.

Deploy the generated `dist/` directory with a rewrite to `index.html` for client routes. A Netlify redirect file and Vercel rewrite are included. For subdirectory hosting set `APP_BASE=/smart-classroom/` at build time and configure the same route fallback under that path.

## Connecting a backend

Start with [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md). It maps the mock services to suggested REST endpoints, describes the telemetry and command contracts, and lists the changes for JWT sessions, MQTT acknowledgments, and server-side automation.
