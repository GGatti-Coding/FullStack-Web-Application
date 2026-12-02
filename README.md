# IMR Movie Portal

CPRG 306, Assignment 3: Full-Stack Web Applications

A web portal for the **Internet Movies Rental Company (IMR)** to manage its movie database. Users can view the movie list and add, edit and delete movies. The data is stored in a Supabase (PostgreSQL) database.

- **Live site:** [add your Vercel link here]
- **Repository:** [add your GitHub link here]

## Team

| Name | Role |
|---|---|
| Tejanpreet Singh Dherdi | [add role, e.g. front-end, API] |
| [Group member] | [add role, e.g. database] |
| [Group member] | [add role] |

## Features

- View the movie list (title, list of actors, release year)
- Add a movie
- Edit a movie (the same form switches to edit mode)
- Delete a movie (with a confirmation prompt)
- Form validation in the browser and again on the server
- Responsive layout with a static navbar and a footer showing company and contact information

## Tech Stack

| Tool | Used for |
|---|---|
| [Next.js](https://nextjs.org) (App Router) | Pages and API routes |
| [React](https://react.dev) | User interface |
| [TypeScript](https://www.typescriptlang.org) | Type checking |
| [Tailwind CSS](https://tailwindcss.com) | Styling |
| [Supabase](https://supabase.com) | PostgreSQL database |
| [React Hook Form](https://react-hook-form.com) | Form state |
| [Zod](https://zod.dev) | Data validation |

## Project Structure

```
app/
  api/movies/route.ts        GET (list all) and POST (add)
  api/movies/[id]/route.ts   PUT (edit) and DELETE (remove)
  layout.tsx                 Page frame: Navbar, content, Footer
  page.tsx                   Home page (shows MovieBoard)
  globals.css                Tailwind import
components/
  MovieBoard.tsx             Movie list, loading state, edit/delete logic
  MovieForm.tsx              Add/edit form with validation
  Navbar.tsx                 Top bar
  Footer.tsx                 Company and contact information
lib/supabase.ts              Shared Supabase client
schemas/movie.ts             Zod validation rules and types
supabase/schema.sql          Database setup: table, rules, security policies
```

## Getting Started

### 1. Requirements
- [Node.js](https://nodejs.org) (current LTS version)
- A [Supabase](https://supabase.com) project

### 2. Install
```bash
npm install
```

### 3. Set up the database
1. Open your Supabase project and go to **SQL Editor**.
2. Paste the contents of `supabase/schema.sql` and run it.

The script is safe to run again. It creates the `movies` table, turns on Row Level Security, adds the access policies, and inserts sample movies if the table is empty.

### 4. Add your environment variables
Copy `.env.example` to `.env` and fill in your own values (Supabase dashboard > **Project Settings > API**):

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-key-here
```

`.env` is ignored by Git, so your keys are never uploaded. When deploying to Vercel, add the same two variables in **Project Settings > Environment Variables**.

### 5. Run
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Other commands
| Command | What it does |
|---|---|
| `npm run build` | Builds the app for production |
| `npm run start` | Runs the production build |
| `npm run lint` | Checks the code with ESLint |

## API

| Method | Address | Body | Success | Errors |
|---|---|---|---|---|
| GET | `/api/movies` | none | 200, list of movies | 500 |
| POST | `/api/movies` | `{ title, actors, release_year }` | 201, the new movie | 400, 500 |
| PUT | `/api/movies/:id` | `{ title, actors, release_year }` | 200, the updated movie | 400, 404, 500 |
| DELETE | `/api/movies/:id` | none | 200, `{ message: "Deleted" }` | 400, 404, 500 |

Errors are sent as `{ "error": "message" }`.

## Validation

The same rules are applied in the form (Zod), in the API routes (Zod) and in the database (`check` constraints), so bad data is rejected even if one layer is skipped.

| Field | Rule |
|---|---|
| `title` | 1 to 80 characters |
| `actors` | 1 to 15 names, entered as comma-separated text (`Tom Hanks, Tim Allen`) |
| `release_year` | Whole number from 1888 to 2100 |

The `:id` in the address must be a positive whole number.

## Database

Table `public.movies`:

| Column | Type | Notes |
|---|---|---|
| `id` | bigint | Generated automatically, primary key |
| `title` | text | Required, 1 to 80 characters |
| `actors` | text[] | Required, 1 to 15 non-empty names |
| `release_year` | integer | Required, 1888 to 2100 |
| `created_at` | timestamptz | Set when the row is created |
| `updated_at` | timestamptz | Refreshed automatically on every edit |

**Row Level Security** is on. Everyone can view movies. Only users whose `app_metadata` has `role = "admin"` can add, edit or delete. The `is_admin()` helper in `schema.sql` does this check.

## Project Status and Known Limitations

- **Admin login is not built yet.** The database only lets admins add, edit and delete, but the app does not have a login yet, so those three actions are blocked by the database until it exists. Viewing movies works.
- Planned work: add login with Supabase Auth, make the API routes use the logged-in user's session, and give admin accounts the `admin` role (the SQL for this is in section 6 of `schema.sql`).

## Notes

- This project uses a recent version of Next.js with changes from older versions. See `AGENTS.md` and the docs inside `node_modules/next/dist/docs/` before changing framework code.