"use client";

import { useState } from "react";
import "./social-share.css";

export default function SocialShare({ anchor, title }: { anchor: string; title: string }) {
  const [notice, setNotice] = useState("");
  function link() {
    return location.origin + location.pathname + "#" + anchor;
  }
  function open(base: string, value: string) {
    window.open(base + encodeURIComponent(value), "_blank", "noopener,noreferrer");
  }
  async function instagram() {
    const url = link();
    setNotice("");
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setNotice("Link copied. Paste it into an Instagram message.");
    } catch {
      window.prompt("Copy this link for Instagram", url);
    }
  }
  return (
    <div className="mc-share mc-social" role="group" aria-label={"Share " + title}>
      <button type="button" aria-label="Share on Facebook" title="Facebook"
        onClick={() => open("https://www.facebook.com/sharer/sharer.php?u=", link())}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M14 23V13.5h3.3l.6-4H14V7c0-1.2.4-2.1 2.1-2.1H18V1.4A21 21 0 0 0 15 1c-3.3 0-5.4 2-5.4 5.6v2.9H6v4h3.6V23z"/>
        </svg>
      </button>
      <button type="button" aria-label="Share on WhatsApp" title="WhatsApp"
        onClick={() => open("https://wa.me/?text=", title + " " + link())}>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path fill="none" stroke="currentColor" strokeWidth="1.9" d="M4 17a9.6 9.6 0 1 1 3.2 3.3L2 22z"/>
          <path d="M8 6.7q.8-.3 1.3.5l1.1 2.4q.2.5-.9 1.6 1 2.2 3.8 3.4l1.2-1.4q.3-.3.8 0l2.4 1.2q.5.3.1 1.4-1.1 2.8-5.3.9-4-1.9-5.7-6-.9-2.4 1.2-4"/>
        </svg>
      </button>
      <button type="button" aria-label="Share via Instagram or copy link" title="Choose Instagram or copy link" onClick={instagram}>
        <svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="2" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/>
          <circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.5" r="1.25" fill="currentColor" stroke="none"/>
        </svg>
      </button>
      <span role="status">{notice}</span>
    </div>
  );
}
