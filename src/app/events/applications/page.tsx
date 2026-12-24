"use client";

import { AccountRequired } from "../session";
import { Back, EventRow, Load, type Application } from "../shared";
import styles from "../events.module.css";

export default function ApplicationsPage() {
  return (
    <div className={styles.wrap}>
      <Back />
      <h1>My applications</h1>
      <div className={styles.panel}>
        <AccountRequired role="member">
          {token => (
            <Load<Application[]> path="/events/applications/me" token={token}>
              {records => records.length ? (
                <ul className={styles.list}>
                  {records.map(record => (
                    <EventRow key={record.id} event={record.event} status={record.status} />
                  ))}
                </ul>
              ) : <p>You haven’t applied for any events yet.</p>}
            </Load>
          )}
        </AccountRequired>
      </div>
    </div>
  );
}
