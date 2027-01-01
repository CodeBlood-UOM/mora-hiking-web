"use client";

import "@/app/summit-white.css";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Camera, ImageOff, RefreshCw, Search, Trophy } from "lucide-react";
import { api } from "@/lib/api";
import type { ClubPhoto, Section, WinnerAnnouncement } from "@/types/clubMedia";
import Badge from "@/components/ui/Badge";
import Button, { buttonClasses } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";

import SocialShare from "./SocialShare";
import { useAuth } from "@/hooks/useAuth";
import "./albums.css";
type MediaItem = ClubPhoto | WinnerAnnouncement;

/** Validate incoming server items before rendering external image URLs. */
function isValidMediaItem(
  value: unknown,
  section: Section,
): value is MediaItem {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  if (typeof row.title !== "string" || !row.title.trim()) return false;

  if (section === "announcements") {
    return (
      Number.isInteger(row.announcement_id) &&
      typeof row.content === "string" &&
      !("media_id" in row)
    );
  }

  if (!Number.isInteger(row.media_id) || typeof row.image_url !== "string") {
    return false;
  }
  if (row.caption != null && typeof row.caption !== "string") return false;

  try {
    const parsed = new URL(row.image_url);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

type Album = { id: number; title: string; photos: ClubPhoto[] };
const path = "/gallery/albums";

function Picture({ photo }: { photo: ClubPhoto }) {
  const [failed, fail] = useState(false);
  return failed ? (
    <span>Photo unavailable</span>
  ) : (
    <Image
      unoptimized
      width={1000}
      height={750}
      src={photo.image_url}
      alt={photo.caption || photo.title}
      onError={() => fail(true)}
    />
  );
}

function Viewer({
  album,
  index,
  close,
}: {
  album: Album;
  index: number;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef([0, 0]);
  const [i, set] = useState(index);
  const n = album.photos.length;
  function move(step: number) {
    set((v) => (v + step + n) % n);
  }
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="ab-view m-auto h-dvh w-screen max-h-none max-w-none bg-[#18212b] text-white p-4 open:grid grid-rows-[auto_minmax(0,1fr)_auto] [&>img]:h-full [&>img]:w-full [&>img]:object-contain [&>img]:min-h-0"
      onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}
      aria-label={album.title}
      onClose={close}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(e) => {
        touch.current = [e.touches[0].clientX, e.touches[0].clientY];
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touch.current[0];
        const dy = e.changedTouches[0].clientY - touch.current[1];
        if (Math.abs(dx) > Math.max(50, Math.abs(dy))) move(dx < 0 ? 1 : -1);
      }}
    >
      <div>
        <strong>{album.title}</strong>
        <button onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
      <Picture key={i} photo={album.photos[i]} />
      <div>
        <button
          disabled={n === 1}
          aria-label="Previous photo"
          onClick={() => move(-1)}
        >
          ←
        </button>
        <span aria-live="polite">
          {album.photos[i].caption || album.photos[i].title} · {i + 1} / {n}
        </span>
        <button
          disabled={n === 1}
          aria-label="Next photo"
          onClick={() => move(1)}
        >
          →
        </button>
      </div>
    </dialog>
  );
}

function Publisher({
  token,
  album,
  done,
}: {
  token: string;
  album?: Album;
  done: (id: number) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <details className="ab-form mhc-glass-strong !bg-[var(--glass-bg-strong)]">
      <summary>{album ? "+ Add photos" : "+ Create album"}</summary>
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const data = new FormData(form);
          const title = album?.title || String(data.get("title")).trim();
          const urls = String(data.get("links"))
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean);
          if (
            !title ||
            urls.length < 1 ||
            urls.length > 50 ||
            urls.some((s) => !/^https?:\/\//i.test(s))
          ) {
            setError(
              "Enter a title and 1–50 direct image links, one per line.",
            );
            return;
          }
          setBusy(true);
          setError("");
          try {
            const result = await api<{ id: number }>(
              path,
              {
                method: "POST",
                body: JSON.stringify({
                  album_id: album?.id,
                  photos: urls.map((image_url) => ({ title, image_url })),
                }),
              },
              token,
            );
            form.reset();
            form.closest("details")?.removeAttribute("open");
            done(result.id);
          } catch (err) {
            setError(err instanceof Error ? err.message : "Could not publish.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {!album && (
          <label>
            Album title
            <input
              required
              name="title"
              maxLength={200}
              placeholder="Hanthana sunrise hike"
            />
          </label>
        )}
        <label>
          Public image links · one per line, up to 50
          <textarea
            required
            name="links"
            rows={5}
            placeholder="https://example.com/photo.jpg"
          />
        </label>
        {!album && <small>The first photo becomes the cover.</small>}
        {error && <p role="alert">{error}</p>}
        <button disabled={busy}>
          {busy ? "Publishing…" : "Publish publicly"}
        </button>
      </form>
    </details>
  );
}

type Item = Album | WinnerAnnouncement;
function valid(row: unknown, gallery: boolean): row is Item {
  if (!gallery) return isValidMediaItem(row, "announcements");
  const item = row as Partial<Album> | null;
  return (
    !!item &&
    Number.isInteger(item.id) &&
    typeof item.title === "string" &&
    Array.isArray(item.photos) &&
    item.photos.length > 0 &&
    item.photos.every((p) => isValidMediaItem(p, "gallery"))
  );
}
export default function MediaPage({ section }: { section: Section }) {
  const isGallery = section === "gallery";
  const { isAdmin, token } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [hash, setHash] = useState("");
  const [index, view] = useState<number | null>(null);
  const [attempt, retry] = useState(0);
  const [status, setStatus] = useState("loading");
  const [search, change] = useState("");
  function load() {
    setStatus("loading");
    retry((n) => n + 1);
  }
  useEffect(() => {
    function sync() {
      setHash(location.hash);
      view(null);
      change("");
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    const c = new AbortController();
    api<unknown>(isGallery ? path : "/announcements", { signal: c.signal })
      .then((rows) => {
        if (!Array.isArray(rows) || !rows.every((r) => valid(r, isGallery)))
          throw Error("Invalid media");
        if (!c.signal.aborted) {
          setItems(rows);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!c.signal.aborted) setStatus("error");
      });
    return () => c.abort();
  }, [isGallery, attempt]);
  const album = items.find(
    (a): a is Album =>
      "photos" in a &&
      (hash === "#album-" + a.id ||
        a.photos.some((p) => hash === "#photo-" + p.media_id)),
  );
  useEffect(() => {
    if (status === "ready" && hash)
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ block: "center" });
  }, [status, hash, album]);
  const q = search.trim().toLowerCase();
  const matches = (text: string) => text.toLowerCase().includes(q);
  const contains = (p: ClubPhoto) => matches(p.title + " " + (p.caption || ""));
  const photos = album?.photos.filter(contains) ?? [];
  const filtered = items.filter(
    (a) =>
      matches(a.title) ||
      ("photos" in a ? a.photos.some(contains) : matches(a.content)),
  );
  const label = album ? "photos" : isGallery ? "albums" : "announcements";
  const count = album ? photos.length : filtered.length;
  const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className="summit-white min-h-screen text-[var(--text-primary)] [overflow-wrap:anywhere]">
      <header className="summit-banner px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-transparent blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
                Mora Hiking Club &middot; University of Moratuwa
              </p>
              <h1 className="text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-5xl">
                {isGallery ? "Photo Gallery" : "Winner Announcements"}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {isGallery
                  ? "Relive summit sunrises, ridge camps, and expedition highlights captured by our hiking community."
                  : "Celebrating competition champions, trail milestones, and official club recognitions."}
              </p>
            </div>

            {/* Switch cleanly between Gallery and Winner Announcements */}
            <nav
              aria-label="Club media sections"
              className="flex flex-wrap gap-2.5"
            >
              <Link
                href="/gallery"
                className={buttonClasses({
                  variant: isGallery ? "primary" : "outline",
                  size: "sm",
                  className: isGallery
                    ? ""
                    : "summit-outline",
                })}
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                Photo Gallery
              </Link>
              <Link
                href="/announcements"
                className={buttonClasses({
                  variant: !isGallery ? "primary" : "outline",
                  size: "sm",
                  className: !isGallery
                    ? ""
                    : "summit-outline",
                })}
              >
                <Trophy className="h-4 w-4" aria-hidden="true" />
                Winner Announcements
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {album && (
          <div className="mb-6" id={"album-" + album.id}>
            <a
              className="font-bold text-[var(--brand-accent-text)]"
              href="#albums"
            >
              ← All albums
            </a>
            <div className="ab-title">
              <h2 className="text-3xl font-black">{album.title}</h2>
              <SocialShare anchor={"album-" + album.id} title={album.title} />
            </div>
          </div>
        )}
        {status === "ready" && (
          <>
            <Card
              variant="strong"
              className="mb-6 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="w-full sm:max-w-md">
                <Input
                  type="search"
                  id="media-search"
                  label={"Search " + label}
                  placeholder={
                    isGallery
                      ? "Hike name or caption"
                      : "Title or announcement details"
                  }
                  icon={<Search size={18} />}
                  value={search}
                  onChange={(e) => {
                    change(e.target.value);
                    view(null);
                  }}
                />
              </div>
              <span
                role="status"
                className="font-bold text-[var(--text-muted)]"
              >
                {count} {count === 1 ? label.slice(0, -1) : label}
              </span>
            </Card>
            {isGallery && isAdmin && token && (
              <Publisher
                key={album?.id ?? 0}
                token={token}
                album={album}
                done={(id) => {
                  change("");
                  location.hash = "album-" + id;
                  load();
                }}
              />
            )}
            {!count && (
              <Card>
                <ImageOff className="mb-3" />
                {q
                  ? "No matches found."
                  : "No " + label + " published yet."}{" "}
                {q && (
                  <Button variant="outline" onClick={() => change("")}>
                    Clear search
                  </Button>
                )}
              </Card>
            )}
            <div className={grid}>
              {album
                ? photos.map((photo, i) => (
                    <button
                      type="button"
                      id={"photo-" + photo.media_id}
                      className="ab-tile cursor-zoom-in focus-visible:outline-4"
                      key={photo.media_id}
                      aria-label={"View photo " + (i + 1)}
                      onClick={() => view(i)}
                    >
                      <Picture photo={photo} />
                    </button>
                  ))
                : filtered.map((item) => {
                    if ("photos" in item)
                      return (
                        <Card
                          interactive
                          key={item.id}
                          className="flex flex-col justify-between gap-3"
                        >
                          <a href={"#album-" + item.id}>
                            <div className="ab-tile">
                              <Picture photo={item.photos[0]} />
                              <span className="ab-count">
                                {item.photos.length}{" "}
                                {item.photos.length === 1 ? "photo" : "photos"}
                              </span>
                            </div>
                            <h2 className="mt-4 text-xl font-extrabold">
                              {item.title} ↗
                            </h2>
                          </a>
                          <SocialShare
                            anchor={"album-" + item.id}
                            title={item.title}
                          />
                        </Card>
                      );
                    const anchor = `winner-${item.announcement_id}`;
                    return (
                      <article id={anchor} key={anchor} className="h-full">
                        <Card
                          variant="glass"
                          interactive
                          className="flex h-full flex-col space-y-4"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <Badge tone="earth">
                              <Trophy
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Winner Announcement
                            </Badge>
                          </div>

                          <h2 className="text-xl font-extrabold text-[var(--text-primary)]">
                            {item.title}
                          </h2>

                          <p className="flex-1 whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-secondary)]">
                            {item.content}
                          </p>

                          <div className="border-t border-[var(--glass-border)] pt-4">
                            <SocialShare anchor={anchor} title={item.title} />
                          </div>
                        </Card>
                      </article>
                    );
                  })}
            </div>
            {album && index !== null && photos[index] && (
              <Viewer
                album={{ ...album, photos }}
                index={index}
                close={() => view(null)}
              />
            )}
          </>
        )}
        {status === "loading" && (
          <div role="status" className={grid}>
            <span className="sr-only">Loading {label}</span>
            {[1, 2, 3].map((k) => (
              <Card key={k} className="h-64 motion-safe:animate-pulse" />
            ))}
          </div>
        )}
        {status === "error" && (
          <Card role="alert">
            Could not load {label}.{" "}
            <Button onClick={load}>
              <RefreshCw size={16} />
              Try again
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
