"use client";

import { Applications } from "../application-status";
import { Back, EventRow } from "../shared";
import styles from "../events.module.css";

export default function ApplicationsPage() {
  return (
    <div className={styles.wrap}>
      <Back />
      <h1>My applications</h1>
      <div className={styles.panel}>
        <Applications next="/events/applications">
          {records => records.length ? (
            <ul className={styles.list}>
              {records.map(record => (
                <EventRow key={record.id} event={record.event} status={record.status} />
              ))}
            </ul>
          ) : <p>You haven’t applied for any events yet.</p>}
        </Applications>
      </div>
    </div>
  );
}
