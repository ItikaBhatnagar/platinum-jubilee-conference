# Platinum Jubilee International Conference Website

## Current State
New project — no existing application files.

## Requested Changes (Diff)

### Add
- Conference website with 5 sections: Hero, About, Schedule, Registration Form, Contact/Footer
- Backend: store registration data (name, email, category, abstract PDF)
- Admin dashboard: login, view registrations, download abstracts
- Blob storage for PDF abstract uploads
- Role-based authorization (admin vs public)

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Select `authorization` and `blob-storage` Caffeine components
2. Generate Motoko backend with:
   - Registration record type (name, email, category, abstractBlobId)
   - submitRegistration() public method
   - getRegistrations() admin-only method
   - Admin role management
3. Frontend sections:
   - Sticky navbar with scroll-spy
   - Hero: conference title, theme, date, Register CTA
   - About: academic tone description of conference significance
   - Schedule: 3-day timeline (Day 1: Inauguration+talks+poster; Day 2: Talks+poster; Day 3: Talks+closing)
   - Registration Form: name, email, category dropdown, abstract PDF upload
   - Contact/Footer: dept address, email, IIT KGP branding
4. Admin dashboard (separate route /admin):
   - Login gate
   - Table of registrations
   - Download abstract PDFs per entry
5. Earth/geology-inspired design: navy blue, forest green, warm beige, slate
6. Smooth scroll animations, responsive layout
