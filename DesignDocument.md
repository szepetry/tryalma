# Design Document

---

## Architecture & Tech Choices

* **Next.js with App Router**
* **TypeScript**
* Responsive UI with **TailwindCSS** and **Vanilla CSS**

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

### **Componentization**

- **Inputs:** Extracted `TextInput`, `SelectInput`, `CheckboxGroup`, and `FileInput`.
- **Table + Filters:**

  - Sorting and filtering built with dedicated components (`TableHeaderCell`, `Filters`).
- **Sidebar with Tabs:**

  - Switches between `Prospects` and `Settings` without separate routes.

---

### **Authentication (Mock)**

- **How:**
  - Login API sets an `alma_auth` cookie to 1.
  - Middleware/layout checks cookie presence.
  - /admin route checks cookie and shows prospects page if logged in, else user is prompted to sign in.
- **Why:** Simple enough for prototype and works unless server restarted.

---

### **Data Layer (Mock DB)**

- **Why:** In-memory DB (`lib/db.ts`) lets us develop quickly without external dependencies.
- **Why:** Faster local iteration and simple unit tests. Would preferred Prisma PostgreSQL but with time constraints this is good enough for mocking.

---

### **File Uploads**

- **How:** Resumes uploaded via `FormData` + temporarily written to `os.tmpdir()`.
- **Why:** Demonstrates file handling without requiring S3 setup.

---

### **Testing Strategy**

- **Component Tests:** Jest + React Testing Library for `TextInput`, and `TableHeaderCell.`
- **API Tests:** Prospect API tested with mocked `req.formData()` objects.
- **Why:** Validates both UI interactions and backend logic.
- Limited on time so couldn't add more API tests to verify concurrency and authentication.

---

## Key Design Decisions & Rationale

1. **TailwindCSS:** Optimizes speed of development while ensuring responsive design.
2. **Reusable UI components**.
3. **Mock DB + auth** → good enough for prototype, swappable later.
4. **Unit tests** → prioritized critical flows (input validation, sorting, status updates).
5. **Responsive and validation feedback**

---

## Future Improvements

- Replace mock DB with **Postgres + Prisma**.
- Add **real auth** (JWT).
- Integrate **file storage** with S3.
- Add **locale**.
- Use **JsonForms** for prospect forms.

---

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
