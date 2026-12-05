# Database & Supabase Workflow Rules

Every time you are asked to do something database-related or schema-related in this project, you MUST strictly adhere to the following workflow:

1. **Local Development First**: 
   - NEVER execute raw SQL against the production database to mutate the schema. 
   - All development must be done using the local Supabase Docker environment (`npx supabase start`).

2. **Schema Management (No ORM)**:
   - We do NOT use an ORM (like Prisma or Drizzle) for schema migrations. We use the Supabase CLI + Raw SQL.
   - Generate a new migration: `npx supabase migration new <descriptive_name>`.
   - Write raw PostgreSQL into the generated migration file.
   - Apply the migration locally to verify: `npx supabase db reset`.
   - Update TypeScript types: `npx supabase gen types typescript --local > src/types/supabase.ts` (ensure the path matches the project structure).

3. **Security & Data Fetching**:
   - Rely heavily on Postgres Row Level Security (RLS) to protect data. Every table must have RLS enabled and proper policies.
   - Use the `@supabase/supabase-js` client and the generated types for all data fetching and mutations in the Next.js app.

4. **Deploying to Production**:
   - Migrations are strictly version-controlled via the `.sql` files in `supabase/migrations/`.
   - Pushing to the live database (`wgwhboqbmsbaltmdnhnq`) is done via `npx supabase db push` (or CI/CD) ONLY after local testing is completely verified by the user.

# Git Workflow Rules

- The agent ONLY edits files. NEVER run `git add`, `git commit`, `git push`, `git merge`, `git rebase`, or any other history/remote-changing git command.
- The user handles all staging, commits, and pushes themselves.
- Read-only git commands (`status`, `diff`, `log`, `branch`) and switching branches when asked are fine.
