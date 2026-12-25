"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import { api, ApiError } from "@/lib/api";
import { CAMPING, SESSION, type HikeEvent } from "@/types";
import { Account, Login, message } from "./Request";
import { localTime } from "./time";

const selectStyle = "mt-2 w-full";

// Events and sessions share these fields. A camp also needs a departure time.
function ScheduleFields({ camp = false }: { camp?: boolean }) {
  return (
    <>
      <Input label="Location" name="location" id="location" required maxLength={200} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="Starts · Sri Lanka" type="datetime-local" id="start" name="start" required />
        <Input label={camp ? "Departure · Sri Lanka" : "Ends · Sri Lanka (optional)"}
          type="datetime-local" id="end" name="end" required={camp} />
      </div>
      <label className="text-sm font-medium">{camp ? "Camping instructions" : "Description"} (optional)
        <textarea className={selectStyle + " py-3"} name="description" rows={3} maxLength={5000} />
      </label>
    </>
  );
}

// All three forms use the same save steps. Each form chooses what happens after a save.
function Editor({ token, path, submit, children, saved }: {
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
    // Keep the page open so the user can correct a mistake without losing the form.
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const values: Record<string, string | number> = {};
    // Skip blank fields and turn the form text into the dates and numbers the API expects.
    for (const [key, value] of fields) {
      const text = String(value).trim();
      if (!text) continue;
      if (key === "start" || key === "end") values[key + "_datetime"] = localTime(text);
      else if (key === "user_id" || key === "max_participants") values[key] = Number(text);
      else values[key] = text;
    }
    // Check the dates before sending the form. Contacts have no date fields.
    if (fields.has("start")) {
      const start = Date.parse(String(values.start_datetime));
      if (!(start > Date.now())) return setError("Choose a future start time in Sri Lanka.");
      if (values.end_datetime && Date.parse(String(values.end_datetime)) <= start) {
        return setError("End time must be after the start time.");
      }
    }
    setError("");
    setBusy(true);
    try {
      // Each form supplies its own URL. JSON turns the form values into text the server can read.
      const result = await api<{ id: number } | { session_id: number }>(path, {
        method: "POST", body: JSON.stringify(values),
      }, token);
      // Sessions return session_id. Events and contacts return id.
      saved("id" in result ? result.id : result.session_id);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) setExpired(true);
      else setError(message(err));
      setBusy(false);
    }
  }

  return (
    <form className="trip-form" onSubmit={save} onChange={() => setError("")}>
      {children}
      {error && <p role="alert" className="text-red-800">{error}</p>}
      {expired ? <Login>Log in again</Login> : (
        <Button type="submit" loading={busy}>{submit}</Button>
      )}
    </form>
  );
}

export function ScheduleEvent() {
  // Open the new event after saving so the admin can add contacts and sessions.
  const router = useRouter();
  return (
    <Card className="trip-panel">
      <Account guest={<Login>Log in as an admin</Login>}>
        {(token, admin) => admin ? (
          <Editor path="/events" token={token} submit="Schedule event" saved={id => router.replace(`/events/${id}`)}>
            <Input label="Event name" id="title" name="title" required maxLength={200} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Category" id="category" name="category" placeholder="Hiking" required maxLength={50} />
              <Input label="Capacity (optional)" id="capacity" name="max_participants" type="number" min={1} max={2147483647} />
            </div>
            <ScheduleFields />
            <p className="text-sm">Scheduling publishes this event immediately. Add emergency contacts and the itinerary on its detail page.</p>
          </Editor>
        ) : <p role="alert">Only active admins can schedule events.</p>}
      </Account>
    </Card>
  );
}

export function AddSession({ event, token, saved }: { event: HikeEvent; token: string; saved: () => void }) {
  // Selecting Camping makes the departure time required.
  const [kind, setKind] = useState<string>(SESSION);
  return (
    <Editor token={token} path={`/events/${event.id}/sessions`} submit="Save session" saved={saved}>
      <label className="text-sm font-medium">Session type
        <select className={selectStyle} name="session_type" value={kind} onChange={e => setKind(e.target.value)}>
          <option value={SESSION}>Session</option>
          <option value={CAMPING}>Camping</option>
        </select>
      </label>
      <Input label="Session title" name="session_title" id="session-title" required maxLength={200} />
      <ScheduleFields camp={kind === CAMPING} />
    </Editor>
  );
}

export function AddContact({ id, token, saved }: { id: number; token: string; saved: () => void }) {
  // The selected contact type decides which fields the form sends.
  const [hospital, setHospital] = useState(false);
  return (
    <Editor token={token} path={`/events/${id}/emergency-contacts`} submit="Save contact" saved={saved}>
      <label className="text-sm font-medium">Contact type
        <select name="kind" className={selectStyle} onChange={e => setHospital(e.target.value === "hospital")}>
          <option value="team">Club contact</option>
          <option value="hospital">Hospital</option>
        </select>
      </label>
      {hospital ? (
        <div key="hospital" className="grid gap-4">
          <Input label="Hospital name" name="name" id="hospital-name" maxLength={200} required />
          <Input label="Address (optional)" name="address" id="address" maxLength={500} />
        </div>
      ) : (
        <div key="team" className="grid gap-4">
          <Input label="Role" name="role" id="role" placeholder="Trail leader" maxLength={60} required />
          <Input label="Club user ID (leave blank for yourself)" name="user_id" id="user-id" type="number" min={1} max={2147483647} />
        </div>
      )}
      <Input label="Emergency phone" name="phone" id="phone" type="tel" minLength={7} maxLength={30} required />
      <p className="text-sm">Signed-in users can view this number. Use a number approved for event use.</p>
    </Editor>
  );
}
