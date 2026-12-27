# Backend integration guide

The current app is a Vite SPA. No endpoint, signing secret, API key, broker address or backend process is required. The contracts below are suggestions for the backend you will implement.

## 1. Replace each adapter

| Current file | Demo source | Suggested integration |
| --- | --- | --- |
| `src/services/authService.js` | `src/data/classrooms.js` teacher | POST /auth/login, GET /auth/me, POST /auth/logout |
| `src/services/classroomService.js` | `src/data/classrooms.js` rooms, profile, initialRoom | GET /classrooms, GET and PATCH /teachers/me, PATCH /classrooms/{id}/settings, GET /classrooms/{id}/activity |
| `src/services/attendanceService.js` | `src/data/attendance.js` roster and `src/data/classrooms.js` subjects | GET /classrooms/{id}/attendance?date=YYYY-MM-DD&subject=... and GET /classrooms/{id}/subjects |
| `src/services/sensorService.js` | `src/data/telemetry.js` initialSensors, sample, powerFor, energyData | GET /classrooms/{id}/sensors?minutes=60, subscribe to telemetry, GET /classrooms/{id}/energy?period=day |
| `src/services/deviceService.js` | `initialRoom().devices` in `src/data/classrooms.js` | GET and PATCH /classrooms/{id}/devices, then wait for device acknowledgment |
| `src/services/noticeService.js` | `initialRoom().notices` in `src/data/classrooms.js` | GET and POST /classrooms/{id}/notices, PATCH and DELETE /classrooms/{id}/notices/{noticeId} |
| `src/services/storage.js` | Browser keys prefixed with `polar.v1.` | Retain only non-sensitive preferences if needed. Remove session and classroom record persistence. |

Create a common HTTP client using a public `VITE_API_BASE_URL` environment variable. Use HTTPS, handle errors, and pass AbortSignals to cancel stale requests. Vite embeds public variables in browser assets. Keep database credentials, JWT signing material and broker credentials on the server.

## 2. Teacher-only access

1. Remove the fixture password and quick-fill control in `src/pages/Login.jsx`. Replace `signIn` with a POST. Return a normalized user object containing id, email and role.
2. In `src/context/AuthContext.jsx` load the current teacher asynchronously. Hold an explicit loading state until GET /auth/me returns. In `src/components/layout/ProtectedRoute.jsx` show Skeleton during this check, then redirect signed-out visitors to /login. Replace the one-account ID check in isTeacher with a check on the verified teacher role.
3. The backend must validate JWT signature, issuer, audience and expiration and check teacher role and classroom assignment on every endpoint and subscription. Prefer an HttpOnly, Secure, SameSite session cookie with appropriate CSRF protection. For bearer APIs, keep short-lived access tokens in memory and handle refresh on the server. Sign out on expired sessions, distinguish 403 from 401, and revoke the session on logout.
4. Treat all browser values as untrusted. Test student accounts against API endpoints and the telemetry stream directly. Deny cross-room access and log device changes on the server.

## 3. State and data contracts

The mock adapters except signIn return synchronously. Changing them to promises also requires updating their callers.

- `src/context/ClassroomContext.jsx` currently reads the room list and state synchronously. Fetch the assigned rooms and profile after authentication, then fetch room-specific data on id change. Replace the shared save function with per-resource mutations. Update state from confirmed server responses, report errors via useToast and prevent duplicate operations.
- `src/pages/Attendance.jsx` and `src/pages/Home.jsx` expect records with roll, name, status, time and date. Status is Present, Absent or Late. Keep ISO dates in the data. Request a seven-day summary separately if the roster is paginated. Export all matching records with the applied sort, including any unloaded pages.
- `src/pages/Notices.jsx` expects id, title, message, date, priority and pinned. Server-generated IDs should replace crypto.randomUUID. Apply validation on both sides and render text as plain text.
- `src/pages/Settings.jsx` saves room name, capacity, temperature, airLimit and delay in minutes. Profile fields are name, email, department, alerts and announcements. Use the stable room ID for requests even when a teacher edits the display name.
- `src/pages/Energy.jsx` consumes total (kWh), cost (INR), savings (%), hourly [{label, power}], comparison [{label, usage, prior}] and split [{name, value}] with percentages summing to 100. Compute costs and period boundaries in the campus timezone on the backend.

## 4. Live sensors and ESP32 control

Replace the interval in `src/services/sensorService.js` with a WebSocket or SSE subscription to your backend. The backend can bridge MQTT and authorize room access. `src/hooks/useLiveSensors.js` should load the initial history, append or replace one-minute buckets, and close the subscription on room change, logout or unmount. Preserve the last reading with a visible stale indicator during reconnects. Reject out-of-order samples.

Example telemetry from `classrooms/cs301/telemetry` using Unix milliseconds, degrees Celsius, kW and kWh

```json
{"at":1798365600000,"people":32,"temp":23.6,"aqi":36,"power":0.552,"kwh":18.4}
```

The live chart expects history entries containing time (HH:mm), people and power. Recompute them from the sample timestamp in the campus timezone.

For `src/pages/Control.jsx`, replace each marked handler with an asynchronous mutation. Keep the array indexes zero-based inside React and map to the physical device IDs in your gateway. For example, publish a command from the backend to `classrooms/cs301/commands`

```json
{"requestId":"cmd-72","device":"light-1","on":true}
```

The device should reply on `classrooms/cs301/state`

```json
{"requestId":"cmd-72","lights":[true,true,true,true,true,true,false,false],"fans":[true,true,true,true,false,false],"speed":3,"auto":true}
```

Disable pending switches, debounce speed updates, match acknowledgments by requestId, and revert on timeout. Confirm the final state after reconnect. Enforce allowed topics, room IDs, fan speeds and command authorization at the gateway. Run occupancy timers on the server or controller and remove the browser timer in ClassroomContext. A missing sensor sample is different from an empty room.

## 5. Cutover checks

Use a staging classroom with simulated devices. Test login refresh, expired credentials, unauthorized room changes, duplicate and delayed messages, missed acknowledgments and offline sensors. Check roster totals and CSV escaping. Replace the demo sensor label in Sidebar and remove unused fixtures once no service imports them. Run `npm test` against revised service contracts and `npm run build` before deployment.
