# D4EXAM Web — Computer-Based Testing Platform

**Repository:** Website / web application for D4EXAM  
**Stack:** React, TanStack Router, Supabase, Vercel  
**Companion app:** [`d4exam-app`](https://github.com/amurunoghenetejiri/d4exam-app) (Android WebView)

D4EXAM is a school examination platform for secure online tests, continuous assessment, and live integrity monitoring.

---

## Roles on the platform

| Role | What they do |
|------|----------------|
| **School Admin** | Registers the school, manages teachers/students, courses, settings, and overall exam configuration. |
| **Teacher / Examiner** | Creates exams, question banks, schedules tests, sets integrity rules (camera, screen share, tab limits), and reviews results. |
| **Departmental Officer** | Monitors live exams for their department, views student feeds, applies officer actions (pause, release, terminate, submit, hold result). |
| **Student** | Writes CBT exams under security rules, with progress saved and resume supported. |

> There is **no public “super admin” or generic “admin”** product role in the student/teacher flow. School-level control is via **School Admin**.

---

## How a school gets started

1. School Admin creates / activates a school account and receives a **School ID**.
2. Teachers are invited or registered under that school.
3. Students are enrolled (matric number, department, level).
4. Teachers create courses and link question banks.
5. Exams are scheduled with duration, question count, and security settings.

### Login

- **School Admin / Teacher / Officer:** staff login with school credentials.
- **Student:** student portal login (matric + password or school-defined auth).

---

## Examination flow

1. Student opens the exam from their dashboard when the window is active.
2. **Security gate** may require:
   - Camera permission  
   - Microphone permission  
   - **Screen share** (for monitoring)  
3. Student starts the exam → timer runs from `ends_at` (server-backed).
4. Answers are saved continuously; leaving and returning **resumes** the same attempt.
5. On submit or time-up, the attempt is graded / locked per exam settings.

### Security & integrity

- **Tab leave / focus loss** counted; configured consequences (pause, warn, terminate).
- **Fullscreen / immersive** mode on supported devices.
- **Camera PIP** for face presence (where enabled).
- **Screen share** stream or frame feed for officers.
- Answered questions can be **locked** after tab violations; unanswered items may reshuffle from the bank.
- Copy/paste and context-menu can be blocked when configured.

### Officer live monitoring

- Live list of in-progress attempts (name, matric, course, timer, answered count, violations).
- Focus a student to see camera / screen feed and **activity timeline** (answers, tab events, warnings).
- Actions: **Pause**, **Release**, **Terminate**, **Submit**, **Post/Hold result** — applied in realtime to the student session.

---

## Deploy

- Production web: Vercel (or your connected host).
- Environment: Supabase URL + anon key (and service role only on secure backends).
- Android users should use **d4exam-app** for reliable screen capture (MediaProjection).

---

## Related

- Android shell: `d4exam-app`
- Docs in-repo: `APP_SETUP.md`, `CAPACITOR_ANDROID.md`, `RESTORE_CBT.md`
