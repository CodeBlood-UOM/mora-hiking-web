# Club events

Start the web app using the README instructions and open [Club events](http://localhost:3000/events). Set `NEXT_PUBLIC_API_URL` to the API origin without the `/api/v1` suffix before starting or building Next.js.

## Integration

The calendar reads `GET /api/v1/events` and the detail page reads `GET /api/v1/events/{id}`. Both are public. The [events API notes](https://github.com/DuminduYasith/mora-hiking-server/blob/feature/events-api/docs/events.md) describe the application response that Member 2 can reuse.

Signed-out visitors follow **Log in to apply** to `/login?next=/events/{id}`. The shared login page on `main` is still a placeholder. The login owner needs to return the user to the requested internal event URL after login. The event adapter reads the bearer token from the `access_token` key in session storage or local storage until the shared `useAuth` hook lands. It never saves credentials.

The detail page checks `GET /api/v1/applications/me` before offering **Apply to join**. A successful `POST /api/v1/events/{id}/apply` displays confirmation. HTTP 401 offers a new login. HTTP 409 rechecks the user's applications to distinguish duplicate submissions from closed events.

## Review steps

1. Use the club’s sample events in an isolated test database. Open **Events** as a visitor. Search by location, choose a category and switch between upcoming and past events.
2. Open a future event. Follow **Log in to apply** and verify the login URL contains the event return path. No application should be submitted.
3. Use a signed-in member session and open a future event in two tabs. Apply in one and repeat in the second. Check that both show the existing application after reload. Check **My applications** for one entry.
4. Try a missing or expired token, an offline API and a failed history request. Check login and retry actions. A past event must show closed applications.
5. Run `npm.cmd run lint` and `npm.cmd run build`.

## Test results

Chrome checks used PostgreSQL 16, Member 2’s sample data and tokens issued by the team's login API in an isolated server. The checks covered signed-out navigation, pending and active accounts, duplicate handling across two tabs, persistence, failed requests and retries. The login token was supplied to the browser directly for the signed-in checks.

At a 390 px viewport, the event content fits. The shared navigation extends to 429 px. Member 5 owns the navigation.

### Member 4 dashboard check

Tested the existing `feature/admin-dashboard` build at `bc7846a` in isolation. The member and application tables, tabs, status toggles, approve and reject actions, and pending counts worked with sample data. The dashboard was visible without login and changes reset on refresh. No admin API requests were made. Admin authorization and persistence still need testing once those routes are available.

## Screenshots

![Desktop event calendar](events/calendar.png)

[Signed-out event](events/logged-out.png) · [Signed-in event](events/member.png) · [Already applied](events/applied.png) · [Mobile calendar](events/mobile.png) · [Admin form](events/form.png)
