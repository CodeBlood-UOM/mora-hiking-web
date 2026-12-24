# Sandun’s events demo and code review

The branch includes Kavindu’s shared components and colors from `d4009e9`. [Review only the event changes](https://github.com/DuminduYasith/mora-hiking-web/compare/d4009e9...feature/event-review-pages). Run the [matching API](https://github.com/DuminduYasith/mora-hiking-server/blob/feature/event-review-api/docs/events.md). Set `NEXT_PUBLIC_API_URL` to the API origin without `/api/v1` before starting Next.js.

## Saturday demo

1. Start on [the landing page](http://localhost:3000/). Activities shows the next three outings. Explore links each destination to its earliest upcoming event. Use **All events** to open the full calendar. Try searching for a place, switching categories and clearing the filters.
2. As an active admin, select **Schedule event**. Enter a future event and try an end time before the start. Correct it and submit. All times are entered and displayed in Sri Lanka time.
3. On the event detail page, add a team contact and a hospital. Enter an invalid phone number first to show validation. Use approved event contact numbers only. The screenshots use fictitious test data.
4. Add a briefing and an overnight camp. Include a campsite, arrival, departure and instructions. Reload to show the saved itinerary in time order.
5. As a visitor, open the same event. The itinerary is public. **Log in to apply** preserves the event URL. Phone numbers are hidden.
6. As a member, choose **Apply to join**. Refresh and check the already-applied message, then open **My applications**. The membership profile’s existing link also opens the real application history.

## Sign-in dependency

The current `dev` login page is a placeholder. The login owner still needs to wire the shared session and return users to the safe internal `next` path. Until the shared hook lands, the event adapter reads `access_token` from session storage or local storage. It never saves passwords or issues tokens. Browser checks used temporary signed sessions and a separate PostgreSQL 16 database. They covered the login redirect and authenticated behavior separately.

## Sunday code review

| Question | Where to look |
| --- | --- |
| How do activities and destinations stay consistent? | [LandingEvents](../src/components/events/LandingEvents.tsx) loads the calendar once and passes the same upcoming records to both sections. |
| How do API errors reach the screen? | [The shared API helper](../src/lib/api.ts) handles the base URL, bearer header, HTTP status and validation messages. [Request](../src/components/events/Request.tsx) renders loading, retry and sign-in states. |
| How do you prevent unauthorized writes? | The UI only shows admin controls when the API reports management access. The server repeats the role check on every write. |
| How are schedules and contacts saved? | [Forms](../src/components/events/Forms.tsx) uses shared Input and Button components. The date helper supplies the Sri Lanka offset. After a successful write, the detail page reloads the relevant list. |
| Why is a second application blocked? | [Details](../src/components/events/Details.tsx) checks existing applications. If a second tab causes a 409, it checks the account history again. PostgreSQL enforces uniqueness and capacity on the server. |
| How would you change a rule? | For a new session option, update the database constraint, the Python enum, the TypeScript type, the form and the tests. For a date display change, start in [time.ts](../src/components/events/time.ts). |

## Verification

Run `npm.cmd run lint` and `npm.cmd run build`. Chrome checks covered the admin and member flows above, empty results, expired sessions, retry after an outage, a duplicate from another tab and the mobile layout at 375 px. In a concurrency test for one remaining place, one request succeeded and the other received 409.

## Screenshots

![Event details showing a briefing, overnight camp and contacts](events/itinerary.png)

[Activities and Explore](events/landing.png) · [Calendar](events/calendar.png) · [Scheduling](events/schedule.png) · [Mobile details](events/mobile.png) · [My applications](events/history.png)
