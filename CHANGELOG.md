# Changelog

## Phase 1: BranaSpace foundation (November 2026)

**Brand and navigation**
- The platform is now **BranaSpace** ("One Space. Many Ways to Learn."). The club keeps its name, the Brana STEM Club.
- New top menu: Home, Studio, Tutors, Projects, Academy, Challenges, Community. Role-based "My space" menus, a new phone menu and footer.
- New home page and six product pages; a page for Dangila General Secondary School (`#academy/dangila-gss`) and for the Brana STEM Club (`#community/brana-stem-club`, the old About page). Old links keep working.
- Admin → Products switches each product on, to preview, or off. Brana Tutors starts in preview.
- Amharic for the new pages.

**Shared foundation** (database migration `20261128120100_branaspace_foundation.sql`)
- Schools and memberships (several roles per person), guardians, communities, notifications, user reports and moderation, an append-only audit log, product switches.
- Dangila General Secondary School is school 1; every existing class, course, exam, notice and challenge belongs to it. Existing accounts keep their roles.
- Children's privacy: visitors and other schools see a student's first name and initial on the blog and shared profiles. Admin → Users → Age sets age groups.
- The notification bell: marked assignments, new class posts, approved teacher accounts, answers to reports.
- Report links on blog posts, blog comments, class comments and shared profiles; Admin → Reports for teachers and admins; Admin → Audit log.
- The account server function and the setup page write to the audit log.

**Speed**
- Simulations load the first time they are opened: the first download is about 36% smaller (from 60 scripts and 890 KB to 36 scripts and 568 KB on the home page). The offline app still saves every lab.

**Engineering**
- Database changes are Supabase CLI migrations (`supabase/migrations`); `ALL_IN_ONE.sql` is generated from them.
- Security tests for the database (`tests/sql`, about 80 checks, including refused attempts), run on an empty Postgres with the migrations applied twice.
- Browser tests in the repository (`tests/e2e`), including the earlier phases' tests.
- GitHub Actions: checks on every push; database migrations to staging on every push to `main`, and to production after approval.
- Netlify: previews and the staging branch use the staging database.

**Before Phase 1 (production fixes, already in the Brana STEM repository)**
- "Unsupported provider" error: the Google button stays hidden until Google sign-in is switched on in Supabase.
- AI providers that are not switched on are hidden; a chosen model is never swapped silently.
- Smooth day/night switch with no flash; install button in the footer; `#setup` admin-only on the server; demo mode only on local addresses; security headers; repository-only files are not served.
