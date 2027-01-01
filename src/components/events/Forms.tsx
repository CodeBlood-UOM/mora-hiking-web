"use client";

import { Button, Card, Input, Select, Textarea } from "./TrailUI";
import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { CAMPING, SESSION, type HikeEvent } from "@/types";
import { Account, Login, message } from "./Request";
import { localTime } from "./time";

/** Events and sessions share these fields. A camp also needs a departure time. */
function ScheduleFields({ camp = false }: { camp?: boolean }) {
  return (
    <>
      <Input
        label="Location"
        name="location"
        id="location"
        placeholder="e.g. Knuckles Mountain Range"
        required
        maxLength={200}
      />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] items-end gap-4">
        <Input
          label="Starts (Sri Lanka Time)"
          type="datetime-local"
          id="start"
          name="start"
          required
        />
        <Input
          label={
            camp
              ? "Departure (Sri Lanka Time)"
              : "Ends (Sri Lanka Time, optional)"
          }
          type="datetime-local"
          id="end"
          name="end"
          required={camp}
        />
      </div>

      <Textarea
        id="description"
        name="description"
        label={camp ? "Camping Instructions (optional)" : "Description (optional)"}
        placeholder="Share trail route details, gear list, or meeting point notes..."
        rows={4}
        maxLength={5000}
      />
    </>
  );
}

/** All three forms share the save steps. Each form chooses what happens after a save. */
function Editor({
  token,
  path,
  submit,
  children,
  saved,
}: {
  token: string;
  path: string;
  submit: string;
  children: ReactNode;
  saved: (id: number) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [expired, setExpired] = useState(false);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const fields = new FormData(event.currentTarget);
    const values: Record<string, string | number> = {};

    // Skip blank fields and convert dates and numbers to the formats the API expects.
    for (const [key, value] of fields) {
      const text = String(value).trim();
      if (!text) continue;
      if (key === "start" || key === "end") {
        values[`${key}_datetime`] = localTime(text);
      } else if (key === "user_id" || key === "max_participants") {
        values[key] = Number(text);
      } else {
        values[key] = text;
      }
    }

    // Check the dates before sending the form. Contacts have no date fields.
    if (fields.has("start")) {
      const start = Date.parse(String(values.start_datetime));
      if (!(start > Date.now())) {
        setError("Choose a future start time in Sri Lanka.");
        return;
      }
      if (values.end_datetime && Date.parse(String(values.end_datetime)) <= start) {
        setError("End time must be after the start time.");
        return;
      }
    }

    setError("");
    setBusy(true);
    try {
      const result = await api<{ id: number } | { session_id: number }>(
        path,
        { method: "POST", body: JSON.stringify(values) },
        token
      );
      // Sessions return session_id. Events and contacts return id.
      saved("id" in result ? result.id : result.session_id);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setExpired(true);
      } else {
        setError(message(err));
      }
      setBusy(false);
    }
  }

  return (
    <form
      className="space-y-5"
      onSubmit={save}
      onChange={() => {
        if (error) setError("");
      }}
    >
      {children}

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/12 px-4 py-3 text-sm font-medium text-[var(--event-danger)]"
        >
          {error}
        </p>
      )}

      <div className="pt-2">
        {expired ? (
          <Login>Sign in again</Login>
        ) : (
          <Button type="submit" loading={busy} loadingText="Saving...">
            {submit}
          </Button>
        )}
      </div>
    </form>
  );
}

/** Form on /events/new for admins to schedule a brand-new club hike/event. */
export function ScheduleEvent() {
  // Open the new event after saving so the admin can add contacts and sessions.
  const router = useRouter();

  return (
    <Card variant="strong" className="p-6 sm:p-8">
      <Account guest={<Login>Sign in as an admin</Login>}>
        {(token, admin) =>
          admin ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--brand-accent-text)]">
                  Admin Event Planner
                </p>
                <h2 className="mt-1 text-2xl font-black text-[var(--text-primary)]">
                  Schedule a New Event
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Scheduling publishes this event immediately. You can add
                  emergency contacts and camping sessions on its detail page.
                </p>
              </div>

              <Editor
                path="/events"
                token={token}
                submit="Schedule Event"
                saved={(id) => router.replace(`/events/${id}`)}
              >
                <Input
                  label="Event Name"
                  id="title"
                  name="title"
                  placeholder="e.g. Ella Rock Sunrise Hike"
                  required
                  maxLength={200}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Category"
                    id="category"
                    name="category"
                    placeholder="Hiking"
                    required
                    maxLength={50}
                  />
                  <Input
                    label="Capacity (optional)"
                    id="capacity"
                    name="max_participants"
                    type="number"
                    placeholder="e.g. 40"
                    min={1}
                    max={2147483647}
                  />
                </div>

                <ScheduleFields />
              </Editor>
            </div>
          ) : (
            <p
              role="alert"
              className="text-sm font-semibold text-[var(--event-danger)]"
            >
              Only active club administrators can schedule events.
            </p>
          )
        }
      </Account>
    </Card>
  );
}

/** Inline admin form to add a session or overnight camp to an event's itinerary. */
export function AddSession({
  event,
  token,
  saved,
}: {
  event: HikeEvent;
  token: string;
  saved: () => void;
}) {
  const [kind, setKind] = useState<string>(SESSION);

  return (
    <Editor
      token={token}
      path={`/events/${event.id}/sessions`}
      submit="Save Session"
      saved={saved}
    >
      <Select
        id="session-type"
        name="session_type"
        label="Session Type"
        value={kind}
        onChange={(e) => setKind(e.target.value)}
      >
        <option value={SESSION}>Session</option>
        <option value={CAMPING}>Camping</option>
      </Select>

      <Input
        label="Session Title"
        name="session_title"
        id="session-title"
        placeholder="e.g. Base Camp Briefing"
        required
        maxLength={200}
      />

      <ScheduleFields camp={kind === CAMPING} />
    </Editor>
  );
}

/** Inline admin form to attach a club contact or nearby hospital to an event. */
export function AddContact({
  id,
  token,
  saved,
}: {
  id: number;
  token: string;
  saved: () => void;
}) {
  // The selected contact type decides which fields the form sends.
  const [hospital, setHospital] = useState(false);

  return (
    <Editor
      token={token}
      path={`/events/${id}/emergency-contacts`}
      submit="Save Contact"
      saved={saved}
    >
      <Select
        id="contact-kind"
        name="kind"
        label="Contact Type"
        value={hospital ? "hospital" : "team"}
        onChange={(e) => setHospital(e.target.value === "hospital")}
      >
        <option value="team">Club Contact</option>
        <option value="hospital">Hospital</option>
      </Select>

      {hospital ? (
        <div key="hospital" className="space-y-4">
          <Input
            label="Hospital Name"
            name="name"
            id="hospital-name"
            maxLength={200}
            required
          />
          <Input
            label="Address (optional)"
            name="address"
            id="address"
            maxLength={500}
          />
        </div>
      ) : (
        <div key="team" className="space-y-4">
          <Input
            label="Role"
            name="role"
            id="role"
            placeholder="Trail Leader"
            maxLength={60}
            required
          />
          <Input
            label="Club User ID (leave blank for yourself)"
            name="user_id"
            id="user-id"
            type="number"
            min={1}
            max={2147483647}
          />
        </div>
      )}

      <Input
        label="Emergency Phone"
        name="phone"
        id="phone"
        type="tel"
        placeholder="+94 77 123 4567"
        helperText="Signed-in users can view this number. Use a number approved for event use."
        minLength={7}
        maxLength={30}
        required
      />
    </Editor>
  );
}
