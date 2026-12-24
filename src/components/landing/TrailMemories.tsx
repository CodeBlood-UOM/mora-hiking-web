"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { GalleryPhoto } from "@/types/galleryPreview";

function isPhoto(value: unknown): value is GalleryPhoto {
  if (!value || typeof value !== "object") return false;
  const photo = value as Partial<GalleryPhoto>;
  return typeof photo.title === "string" && typeof photo.image_url === "string"
    && /^https?:\/\//i.test(photo.image_url);
}

export default function TrailMemories() {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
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

  function share() {
    const url = encodeURIComponent(window.location.href.split("#")[0]);
    window.open("https://www.facebook.com/sharer/sharer.php?u=" + url, "_blank", "noopener,noreferrer");
  }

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
          <figure key={photo.image_url}>
            <Image unoptimized width={720} height={540} src={photo.image_url} alt="" />
            <figcaption>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mh-links">
        <Link href="/gallery">View full gallery &#8594;</Link>
        <button onClick={share}>Share on Facebook &#8599;</button>
      </div>
    </section>
  );
}
