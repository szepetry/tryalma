# alma – Immigration Assessment (Next.js + TS)

## Run

1) `npm i`
2) `npm run dev` -> http://localhost:3000

## Pages

- Public lead (prospect) form: `/assessment`
- Confirmation: `/confirmation`
- Admin: checks for auth, and then redirects based on: isAuth ? `/admin/prospects` : `/admin/login`
- Admin login: `/admin/login` (mock auth)
  - Email: `admin@alma.ai`
  - Password: `password`
- Admin prospects: `/admin/prospects` (requires cookie via login)

## API

- `GET /api/prospects` — list all (in-memory)
- `POST /api/prospects` — submit form (multipart). Saves resume to OS tmpdir.
- `PATCH /api/prospects/:id` — update `status` (`PENDING` | `REACHED_OUT`)
- `POST /api/login` — sets `alma_auth=1` cookie
- `POST /api/logout` — clears cookie

## Demo

### 1) Assessment (Correct)

<img src="./demo/Demo1.gif" alt="Correct Assessment" width="500" />

### 2) Assessment (Form validation)

<img src="./demo/Demo2.gif" alt="Form Validation" width="500" />

### 3) Admin Auth

<img src="./demo/Demo3.gif" alt="Admin Auth" width="500" />

### 4) Admin Prospects

<img src="./demo/Demo4.gif" alt="Admin Prospects" width="500" />

### 5) Admin (Lead status changed)

<img src="./demo/Demo5.gif" alt="Form Validation" width="500" />

### 6) Sorting (Based on name and submitted time)

<img src="./demo/Demo6.gif" alt="Sorting by name and time" width="500" />

### 7) Search

<img src="./demo/Demo7.gif" alt="Search" width="500" />

### 8) Sorting (Based on Status)

<img src="./demo/Demo8.gif" alt="Sorting by status" width="500" />

### 9) Logout

<img src="./demo/Demo9.gif" alt="Logout" width="500" />
