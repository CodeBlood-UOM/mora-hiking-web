"use client";

import SocialShare from "@/components/media/SocialShare";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { ClubPhoto } from "@/types/clubMedia";

function isPhoto(value: unknown): value is ClubPhoto {
  if (!value || typeof value !== "object") return false;
  const photo = value as Partial<ClubPhoto>;
  return Number.isInteger(photo.media_id) && typeof photo.title === "string" && typeof photo.image_url === "string"
    && /^https?:\/\//i.test(photo.image_url);
}

export default function MemoriesSection() {
  const [photos, setPhotos] = useState<ClubPhoto[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const data = await api<unknown>("/gallery", { signal: controller.signal });
        if (!Array.isArray(data) || !data.every(isPhoto)) throw new Error("Invalid gallery");
        if (controller.signal.aborted) return;
        setPhotos(data.slice(0, 3));
        setStatus("ready");
      } catch {
        if (!controller.signal.aborted) setStatus("error");
      }
    }
    void load();
    return () => controller.abort();
  }, [attempt]);

  return (
    <section id="memories" className="mh-memories" aria-labelledby="gallery-heading">
      <p className="mh-label">Club photo journal</p>
      <h2 id="gallery-heading">Trail memories</h2>
      <div aria-live="polite">
        {status === "loading" && <p>Loading photos...</p>}
        {status === "error" && (
          <p>We couldn&rsquo;t load the photos. <button onClick={() => {
            setStatus("loading");
            setAttempt(n => n + 1);
          }}>Try again</button></p>
        )}
        {status === "ready" && !photos.length && <p>No photos published yet.</p>}
      </div>
      <div className="mh-grid">
        {photos.map(photo => (
          <figure key={photo.media_id}>
            <Link href={"/gallery#photo-" + photo.media_id}>
              <Image unoptimized width={720} height={540} src={photo.image_url} alt={photo.title} />
            </Link>
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mh-links">
        <Link href="/gallery">View full gallery &#8594;</Link>
        <SocialShare anchor="memories" title="Mora Hiking Club – Trail memories" />
      </div>
    </section>
  );
}
