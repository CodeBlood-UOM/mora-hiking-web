/* ============================================================================
 * MORA HIKING CLUB — LANDING TRAIL MEMORIES SECTION
 * ----------------------------------------------------------------------------
 * Target path in mora-hiking-web: src/components/landing/MemoriesSection.tsx
 * Folder: 02-landing-and-media-kavindu
 *
 * Fetches up to 3 latest club photos from GET /api/v1/gallery, renders them in
 * frosted glass frames with hover zoom, graceful loading/error/empty states,
 * Social sharing, and standardized navigation to /gallery.
 * ============================================================================ */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Camera,
  RefreshCw,

  Trophy,
} from "lucide-react";
import { api } from "@/lib/api";
import type { ClubPhoto } from "@/types/clubMedia";
import Button, { buttonClasses } from "@/components/ui/Button";
import SocialShare from "@/components/media/SocialShare";
import Card from "@/components/ui/Card";

/** Runtime guard ensuring each returned gallery item has a safe HTTP(S) URL. */
function isValidPhoto(value: unknown): value is ClubPhoto {
  if (!value || typeof value !== "object") return false;
  const row = value as Partial<ClubPhoto>;
  return (
    typeof row.title === "string" &&
    row.title.trim().length > 0 &&
    typeof row.image_url === "string" &&
    /^https?:\/\//i.test(row.image_url)
  );
}

export default function MemoriesSection() {
  const [photos, setPhotos] = useState<ClubPhoto[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGalleryPreview() {
      try {
        const data = await api<unknown>("/gallery", {
          signal: controller.signal,
          cache: "no-store",
        });

        if (!Array.isArray(data) || !data.every(isValidPhoto)) {
          throw new Error("Unexpected gallery response");
        }

        if (!controller.signal.aborted) {
          setPhotos(data.slice(0, 3));
          setStatus("ready");
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus("error");
        }
      }
    }

    void loadGalleryPreview();
    return () => controller.abort();
  }, [attempt]);

  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--brand-accent-text)]">
              Club Photo Journal
            </p>
            <h2
              id="memories-heading"
              className="mt-2 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl"
            >
              Trail Memories
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Moments captured along Sri Lanka&apos;s misty ridges, campsites,
              and summits by Mora Hiking Club explorers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/announcements"
              className={buttonClasses({ variant: "outline", size: "sm" })}
            >
              <Trophy className="h-4 w-4 text-[#45AC32]" aria-hidden="true" />
              <span>Winner Announcements</span>
            </Link>
            <Link
              href="/gallery"
              className={buttonClasses({ variant: "primary", size: "sm" })}
            >
              <span>Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Loading Skeleton State */}
        {status === "loading" && (
          <div
            role="status"
            aria-label="Loading trail memories"
            className="grid gap-6 md:grid-cols-3"
          >
            {[1, 2, 3].map((slot) => (
              <Card key={slot} className="overflow-hidden p-0">
                <div className="aspect-[4/3] w-full animate-pulse bg-[var(--bg-subtle)]" />
                <div className="space-y-2 p-5">
                  <div className="h-4 w-2/3 animate-pulse rounded bg-[var(--bg-subtle)]" />
                  <div className="h-3 w-1/2 animate-pulse rounded bg-[var(--bg-subtle)]" />
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Error State with Retry Button */}
        {status === "error" && (
          <Card className="flex flex-col items-center py-12 text-center">
            <Camera
              className="h-10 w-10 text-[var(--brand-accent-text)]"
              aria-hidden="true"
            />
            <p className="mt-4 text-base font-bold text-[var(--text-primary)]">
              Unable to load trail photos right now
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Make sure the club server is running, then try again.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => {
                setStatus("loading");
                setAttempt((n) => n + 1);
              }}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Try Again
            </Button>
          </Card>
        )}

        {/* Empty State */}
        {status === "ready" && photos.length === 0 && (
          <Card className="flex flex-col items-center py-12 text-center">
            <Camera
              className="h-10 w-10 text-[var(--brand-accent-text)]"
              aria-hidden="true"
            />
            <h3 className="mt-4 text-lg font-bold text-[var(--text-primary)]">
              No trail photos published yet
            </h3>
            <p className="mt-1 max-w-md text-sm text-[var(--text-secondary)]">
              Check back after our next club expedition for highlights from the
              summit.
            </p>
          </Card>
        )}

        {/* Photo Cards Grid */}
        {status === "ready" && photos.length > 0 && (
          <>
            <div className="grid gap-6 md:grid-cols-3">
              {photos.map((photo) => (
                <figure key={photo.media_id ?? photo.image_url}>
                  <Card
                    variant="glass"
                    interactive
                    className="group overflow-hidden p-0"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-subtle)]">
                      <Image
                        src={photo.image_url}
                        alt={photo.title}
                        width={720}
                        height={540}
                        unoptimized
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-5">
                      <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                        {photo.title}
                      </h3>
                      {photo.caption && (
                        <p className="mt-1.5 line-clamp-2 text-sm text-[var(--text-secondary)]">
                          {photo.caption}
                        </p>
                      )}
                    </figcaption>
                  </Card>
                </figure>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm italic text-[var(--text-muted)]">
                &ldquo;The Trail Never Ends&rdquo;
              </p>
              <SocialShare anchor="memories" title="Mora Hiking Club — Trail memories" />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
