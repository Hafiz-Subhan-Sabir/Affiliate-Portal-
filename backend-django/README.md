# Backend Django API

This backend replaces the Flask tracker and adds:

- Name-based login (`/api/auth/login`)
- One referral ID per section (complete/single/exclusive)
- Click, lead, and sale tracking
- Points + earnings accumulation
- Stats, funnel, visitors, and recent referrals endpoints

## Run

1. `pip install -r requirements.txt`
2. `python manage.py migrate`
3. `python manage.py runserver 0.0.0.0:8001 --noreload`

## Core endpoints

- `POST /api/auth/login` with `{ "name": "..." }`
- `POST /api/track/click` with `{ affiliate_id, visitor_id }`
- `POST /api/track/lead` with `{ affiliate_id, visitor_id, email }`
- `POST /api/track/sale` with `{ affiliate_id, visitor_id, email, amount }`
- `GET /api/track/stats?affiliate_id=...`
- `GET /api/track/affiliate-visitors?affiliate_id=...`
- `GET /api/track/funnel?affiliate_id=...`
- `GET /api/track/recent-referrals?affiliate_id=...`
