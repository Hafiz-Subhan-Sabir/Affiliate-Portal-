# Affiliate Portal (Next.js)

Cyber-themed affiliate dashboard UI connected to the Django backend in `../backend-django`.

## Run

1. Install deps:
   - `npm install`
2. Copy env:
   - `copy .env.example .env.local`
3. Start frontend:
   - `npm run dev`
4. Start backend (separate terminal):
   - `cd ..\\backend-django`
   - `pip install -r requirements.txt`
   - `python manage.py migrate`
   - `python manage.py runserver 0.0.0.0:8001 --noreload`

Frontend runs on `http://localhost:5173`.

## Login and Sync Core purpose

When users open the app they first see `/login`.

- User enters a name
- Backend creates/returns one referral ID per section:
  - `complete`
  - `single`
  - `exclusive`
- User is sent to `/dashboard` and these IDs drive all tracking data

`Sync Core` refreshes live data for the currently selected section referral ID:

- stats
- visitors
- funnel
- recent referrals

## Backend endpoints used

- `POST /api/auth/login`
- `GET /api/track/stats?affiliate_id=...`
- `POST /api/track/click`
- `POST /api/track/lead`
- `POST /api/track/sale`
- `GET /api/track/affiliate-visitors?affiliate_id=...&limit=...`
- `GET /api/track/funnel?affiliate_id=...`
- `GET /api/track/recent-referrals?affiliate_id=...&limit=...`
