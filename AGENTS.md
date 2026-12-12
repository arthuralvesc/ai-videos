# ai-videos
A video platform built with NestJS and TypeScript: direct-to-storage uploads, an FFmpeg worker, Whisper transcription, and AI-generated summaries, chapters, and tags. It also features semantic search with pgvector and Q&A that cites the exact timestamp.

## Commands 
- Install: npm install
- Start locally: From the repo root, start infrastructure with docker compose -p videos up -d. It exposes Postgres on host port 55301, the MinIO S3 API on 55307 and the MinIO console on 55308. Then run the backend with cd api && npm run start:dev.
- Test a single file: npm vitest run path/to/file.test.ts
- Run full test suite (only before PR): npm test
- Quick check (types + lint + affected tests): npm check
- New migration: npx prisma migrate dev --name <name>

## Where to find what isn't obvious 
- Architecture decisions: docs/adr/. Read the module's ADR before changing its structure.
- Feature specs: docs/specs/. The task spec is the source of truth for what "done" means.

## Rules
- TypeScript strict. any and @ts-ignore are forbidden; use unknown and narrow it.
- Test-first for domain logic; test names must reference the acceptance criterion (AC).
- Do not change libraries or patterns from docs/adr without proposing a new ADR.
- Do not modify docs/spec.md without asking. If the spec seems wrong, stop and ask.
- Small commits, in English, in the imperative mood, referencing the acceptance criterion (AC).

## Definition of Done 
- A new test covering each acceptance criterion from the spec, observed failing before the fix.
- npm check passing (green). Paste the command and output in the PR.
- Visual changes: before and after screenshots in the PR.
- Small draft PR with the linked issue (Fixes ENG-123).

## Don'ts
- Do not edit migrations that have already been merged into `main`. Create a new one instead.
- Do not add dependencies without explaining why in the PR.

## Forbidden
- Reading or printing `.env*` files.
- `git push --force`, `prisma db push`, or editing already applied files in `prisma/migrations/`.