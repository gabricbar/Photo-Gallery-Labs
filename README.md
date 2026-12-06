# Photo Gallery Labs

Academic web development project for **Introduction to Software Engineering and Information Systems II (IISSI II)** at the University of Seville (2023–2024).

## Overview

A photo-sharing web application prototype built on the course's Photo Gallery Labs starter project. The coursework explores a browser-based frontend connected to a relational database through REST endpoints provided by Silence, a teaching framework developed by the DEAL research group at the University of Seville.

## Technologies

- HTML, CSS, Bootstrap and Font Awesome
- JavaScript (ES modules), Axios and asynchronous HTTP requests
- MySQL/MariaDB-compatible SQL
- Silence REST API framework

## Scope

- Photo gallery and individual photo views
- Photo submission, editing and deletion workflows
- Registration form validation and session-aware navigation
- Relational schema for users, photos, comments, votes, tags and user follows
- Generated API clients and HTTP request test templates

These are the features represented in the source and schema; not all workflows are complete or functional.

## Repository structure

```text
web/          HTML pages, CSS, JavaScript and assets
endpoints/    Silence endpoint definitions
sql/          Database schema, views and demo data
tests/        Generated HTTP request templates
settings.py   Local server and database configuration
```

## Development and provenance

The imported academic repository retains the original lab commits. This update restores later local coursework files (gallery logic, registration, session-aware navigation and photo action code) from the student's archived workspace. It does not include other students' solutions or an unverified exam submission. The original course scaffold and generated files remain attributable to their respective authors; this is not an application built entirely from scratch.

## Local setup (not verified end to end)

The project requires Python with the course-compatible Silence framework and a local MySQL/MariaDB instance. Configure `PGL_DB_USER`, `PGL_DB_PASSWORD`, `PGL_DB_NAME` (defaults to `gallery`) and optionally `PGL_SECRET_KEY` in your environment. The database server is configured at `127.0.0.1:3306`; the application uses port `8080` and API prefix `/api/v1`.

The original configuration specifies `silence createdb` to run the SQL scripts in order. **Use a disposable local database only:** the schema script drops existing project tables. Consult the documentation for the course-compatible Silence version for server startup. Seed users are synthetic and their passwords are not provided; photo URLs use local placeholder assets. The secret key is generated at startup unless configured explicitly.

## Current status and limitations

This is an archived coursework prototype, not a production-ready application. The recovered local files preserve the original implementation, including unresolved integration issues: mismatched gallery element IDs, missing API module imports, incomplete login and photo forms, and photo detail routing. The schema includes comments, votes, tags and follows, but their complete frontend workflows are not verified. Generated REST endpoints do not adequately enforce photo visibility and ownership, and rendered HTML needs input-safety review. Do not deploy with real user data.

The update replaces hard-coded configuration secrets and identifiable seed records with safer local configuration and synthetic examples. This does not remove earlier values from Git history. The application has not been run against a live database as part of this archival update.

## Academic context

University of Seville · School of Computer Engineering · IISSI II
