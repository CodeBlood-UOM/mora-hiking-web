"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { api } from "@/lib/api";
import type { ClubPhoto, WinnerAnnouncement, Section } from "@/types/clubMedia";
import "./media.css";

type Item = ClubPhoto | WinnerAnnouncement;

function validItem(value: unknown, section: Section): value is Item {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  if (typeof row.title !== "string" || !row.title.trim()) return false;
  if (section === "announcements") {
    return Number.isInteger(row.announcement_id) && typeof row.content === "string"
      && !("media_id" in row);
  }
  if (!Number.isInteger(row.media_id) || typeof row.image_url !== "string") return false;
  if (row.caption != null && typeof row.caption !== "string") return false;
  try {
    const url = new URL(row.image_url);
    return ["http:", "https:"].includes(url.protocol);
  } catch {
    return false;
  }
}

function Share({ anchor }: { anchor: string }) {
  function openShare() {
    const url = window.location.origin + window.location.pathname + "#" + anchor;
    window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url),
      "_blank", "noopener,noreferrer");
  }
  return <button className="mc-share" onClick={openShare}>Share on Facebook ↗</button>;
}

function Photo({ photo }: { photo: ClubPhoto }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [failed, setFailed] = useState(false);
  const anchor = "photo-" + photo.media_id;

  return (
    <article id={anchor}>
      <Card>
        {failed ? <p role="status">Image unavailable</p> : (
          <button className="mc-thumb" onClick={() => dialog.current?.showModal()}
            aria-label={"Enlarge " + photo.title}>
            <Image src={photo.image_url} alt={photo.title} width={800} height={600}
              unoptimized onError={() => setFailed(true)} />
          </button>
        )}
        <h2>{photo.title}</h2>
        {photo.caption && <p>{photo.caption}</p>}
        <Share anchor={anchor} />
        <dialog ref={dialog} aria-label={photo.title}>
          <div className="mc-bar">
            <strong>{photo.title}</strong>
            <Button onClick={() => dialog.current?.close()}>Close ×</Button>
          </div>
          <Image src={photo.image_url} alt={photo.title} unoptimized width={1600} height={1200} />
        </dialog>
      </Card>
    </article>
  );
}

export default function MediaPage({ section }: { section: Section }) {
  const [items, setItems] = useState<Item[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const gallery = section === "gallery";
  const label = gallery ? "photos" : "announcements";

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const rows = await api<unknown>("/" + section, { signal: controller.signal });
        if (!Array.isArray(rows) || !rows.every(row => validItem(row, section))) {
          throw new Error("Unexpected response");
        }
        if (controller.signal.aborted) return;
        setItems(rows);
        setStatus("ready");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }
    void load();
    return () => controller.abort();
  }, [section, attempt]);

  useEffect(() => {
    if (status === "ready" && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, [status]);

  return (
    <div className="mc-media">
      <header>
        <nav aria-label="Club media">
          <Link href="/">← Mora Hiking Club</Link>
          <Link href={gallery ? "/announcements" : "/gallery"}>
            {gallery ? "Winner announcements" : "Photo gallery"} ↗
          </Link>
        </nav>
        <p>University of Moratuwa</p>
        <h1>{gallery ? "Photo gallery" : "Winner announcements"}<span>.</span></h1>
      </header>
      <div className="mc-body">
        <div aria-live="polite">
          {status === "loading" && <p>Loading {label}…</p>}
          {status === "error" && (
            <Card>
              <h2>Couldn’t load {label}</h2>
              <p>Please try again in a moment.</p>
              <Button onClick={() => {
                setStatus("loading");
                setAttempt(n => n + 1);
              }}>Try again</Button>
            </Card>
          )}
          {status === "ready" && items.length === 0 && <Card>No {label} published yet.</Card>}
        </div>
        <div className={gallery ? "mc-photos" : "mc-winners"}>
          {items.map(item => {
            if ("media_id" in item) return <Photo key={item.media_id} photo={item} />;
            const anchor = "winner-" + item.announcement_id;
            return (
              <article id={anchor} key={anchor}>
                <Card>
                  <h2>{item.title}</h2>
                  <p>{item.content}</p>
                  <Share anchor={anchor} />
                </Card>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
