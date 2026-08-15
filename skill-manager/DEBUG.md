# Startup Debug Record

## Observations

- `start-dev.cmd` invokes `npm run dev` from the project root.
- Node.js is `v24.13.1`; npm is `11.8.0`.
- `backend/node_modules/.bin/tsx.cmd` exists.
- `node_modules/.bin/concurrently.cmd` and `frontend/node_modules/.bin/vite.cmd` do not exist.
- Reproduction output: `'concurrently' is not recognized as an internal or external command`.
- Because the root command exits before the frontend starts, Vite never executes `vite --open` and no browser opens.

## Hypotheses

### H1: Root and frontend dependencies are missing (ROOT HYPOTHESIS)

- Supports: both dependency executables are absent; the launcher reports that `concurrently` is not recognized.
- Conflicts: none.
- Test: run the launcher and capture the first missing executable error.

### H2: Vite `--open` is unsupported

- Supports: the browser did not open.
- Conflicts: Vite never started, so this option was not reached.
- Test: start Vite after dependencies are installed and observe the browser launch.

### H3: Security software removed the new launcher

- Supports: the previous launcher was quarantined.
- Conflicts: the safe launcher exists and executes successfully up to the missing dependency.
- Test: verify the file exists immediately before execution.

## Experiments

- Executed `start-dev.cmd` with non-interactive input.
- Result: H1 confirmed. npm reached the root `dev` script and failed because `concurrently` is not installed.

## Root Cause

The project root and frontend dependencies have not been installed, so the frontend process and its browser-opening option never start.

## Fix

- Ran the authorized one-time dependency installation with `npm run install:all`.
- The launcher then started Vite successfully and opened `http://localhost:5173`.

## Backend Startup Observations

- After dependency installation, Vite started successfully with `vite --open`.
- The backend failed with `ENOENT` for `<previous-project-root>/skill-main/INDEX.md`.
- The configured old path does not exist.
- The actual index exists at `../skill-main/INDEX.md` relative to `skill-manager`.
- Frontend proxy requests failed with `ECONNREFUSED` because the backend exited before listening on port 3000.

## Backend Startup Hypotheses

### H1: Repository paths are hard-coded to the previous location (ROOT HYPOTHESIS)

- Supports: `backend/src/config.ts` contains the exact nonexistent path from the error.
- Conflicts: none.
- Test: compare the configured and repository-relative `INDEX.md` paths.

### H2: The repository does not contain `INDEX.md`

- Supports: the backend reports `ENOENT`.
- Conflicts: the repository-relative file exists.
- Test: check the actual file with `Test-Path`.

### H3: The backend lacks permission to read `INDEX.md`

- Supports: either permissions or absence can prevent opening a file.
- Conflicts: the error is `ENOENT`, not `EACCES`, and the configured parent directory is absent.
- Test: read the repository-relative file from the same shell identity.

## Backend Startup Experiment

- Compared both paths with `Test-Path`.
- Result: H1 confirmed; the configured path is absent and the repository-relative path exists.

## Backend Root Cause

The backend used absolute paths from the repository's previous location, so moving the repository prevented it from loading `INDEX.md` and starting the API server.

## Backend Fix

- Derive `skill-main`, `input-zip`, `.trash`, and `INDEX.md` paths from the current repository location.
- Verify the frontend and backend endpoints after the watch process reloads.
