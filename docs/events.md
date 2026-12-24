# Club event pages

Start the web app using the README instructions and open [Club events](http://localhost:3000/events). Set `NEXT_PUBLIC_API_URL` to the API origin without the `/api/v1` suffix before starting or building Next.js.

The calendar and details use the [events API](https://github.com/DuminduYasith/mora-hiking-server/blob/feature/events-api/docs/events.md). Creation and applications also need the server’s [login and current-user routes](https://github.com/DuminduYasith/mora-hiking-server/tree/feature/auth-endpoints). The event pages hold sign-in state in memory while the shared login pages are being developed. A full page reload requires signing in again for protected actions.

## Review steps

1. Open **Events** as a visitor. Search by location, select a category and switch between upcoming and past events. Past events should have applications closed.
2. Choose **Create event** and sign in as an active admin. Try a past date, then create a future event. Check its details and its entry in the calendar. All times are in Sri Lanka time.
3. Sign out and open the new event. Choose **Apply to join**, sign in as an active member and confirm. Open **My applications** and check that the event appears once. Return to the event and check that another submission is unavailable.
4. Check a narrow viewport and verify the error and retry controls with the API temporarily offline.
5. Run `npm.cmd run lint` and `npm.cmd run build`.

## Screenshots

![Desktop event calendar](events/calendar.png)

[Mobile calendar](events/mobile.png) · [Admin creation form](events/form.png)
