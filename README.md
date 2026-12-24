# ResolveHub | IT Service Request and Technical Support Management Platform

Local-first React / Express / MySQL service desk. No mock tickets, no AI, no paid APIs. See documentation/LOCAL_SETUP_AND_EXECUTION_GUIDE.pdf for the complete Windows setup and acceptance checklist.

## Quick start (Windows PowerShell)
Install Node.js 22 LTS and MySQL Server 8.x. Open this folder in VS Code.

Backend terminal:
```
cd backend
Copy-Item .env.example .env
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```
Edit backend/.env with your MySQL credentials, generated secret and private administrator credentials. Then:
```
npm.cmd ci
npm.cmd run db:init
npm.cmd test
npm.cmd start
```
Frontend terminal (from project root):
```
cd frontend
Copy-Item .env.example .env
npm.cmd ci
npm.cmd run dev -- --port 5173 --strictPort
```
Open http://localhost:5173. All roles use the same login; registration creates employees only. Administrator creates technicians. Health endpoint: http://localhost:5000/api/health.

## Workflow
Employee creates ticket; admin assigns active technician; technician starts work and resolves with a note; employee closes or reopens with reason; closed tickets accept one rating. Employees can edit/delete only open tickets. Admin can disable accounts, manage categories and knowledge articles. Notifications are in-app and fetched on page access. Deadline targets are elapsed calendar hours (Low 72, Medium 24, High 8, Critical 4), not business-hour SLAs. All comments are visible to the requester and assigned technician. No file attachments or email delivery. Dashboard analytics are computed from actual records.

## Validation and deployment limitations
Five workflow unit tests and backend syntax checks passed. Dependency installation could not complete in the offline environment; frontend build, browser rendering, MySQL initialization and end-to-end API tests remain unverified. No AWS resources created. Before public deployment: test on Windows, update/audit dependencies, restrict employee registration to authorized organization members, configure HTTPS and secure cookies, least-privilege DB account, backup/restore, reverse proxy and security review. Do not expose local credentials. Admin initialization does not reset an existing password. No fake records are seeded; only categories and original help articles.

## Design references
Freshservice helpdesk: https://www.freshworks.com/freshservice/it-helpdesk-software/
Jira Service Management: https://www.atlassian.com/software/jira/service-management/ticketing-software
Original implementation inspired by ticket queues, self-service knowledge and priority targets.
