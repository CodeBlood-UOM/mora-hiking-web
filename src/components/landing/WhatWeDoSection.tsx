import Link from "next/link";

import {
  ArrowRight,
  Compass,
  Footprints,
  Leaf,
  Trophy,
} from "lucide-react";

import "@/styles/what-we-do.css";

const clubValues = [
  {
    number: "01",
    icon: Trophy,
    title: "Empowering Excellence",
    description:
      "Building confidence, leadership and resilience through outdoor experiences, teamwork and personal challenges.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Exploring Diversity",
    description:
      "Discovering different landscapes, perspectives and experiences while embracing the diversity of our community.",
  },
  {
    number: "03",
    icon: Leaf,
    title: "Conserving along the Trail",
    description:
      "Respecting natural habitats, appreciating biodiversity and protecting the environments we explore.",
  },
  {
    number: "04",
    icon: Footprints,
    title: "Walking Sustainably",
    description:
      "Encouraging responsible hiking, mindful outdoor practices and a lasting respect for the natural world.",
  },
];

export default function WhatWeDoSection() {
  return (
    <section
      id="what-we-do"
      aria-labelledby="what-we-do-title"
      className="mhc-values-section"
    >
      {/* Decorative background */}
      <div
        className="mhc-values-grain"
        aria-hidden="true"
      />

      <svg
        className="mhc-values-topography"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <g
          stroke="currentColor"
          strokeWidth="1"
        >
          {[100, 140, 180, 220, 260, 300].map(
            (radius) => (
              <ellipse
                key={radius}
                cx="1150"
                cy="80"
                rx={radius * 1.4}
                ry={radius}
                transform="rotate(-25 1150 80)"
              />
            ),
          )}

          {[80, 120, 160, 200, 240].map(
            (radius) => (
              <ellipse
                key={radius}
                cx="30"
                cy="650"
                rx={radius * 1.5}
                ry={radius}
                transform="rotate(25 30 650)"
              />
            ),
          )}
        </g>
      </svg>

      <div className="mhc-values-container">
        {/* Section introduction */}
        <header className="mhc-values-header">
          <div className="mhc-values-eyebrow">
            <span />
            What we do
            <span />
          </div>

          <h2
            id="what-we-do-title"
            className="mhc-values-title"
          >
            Beyond the trail.
          </h2>

          <p className="mhc-values-lead">
            Four values. One shared spirit of adventure.
          </p>

          <p className="mhc-values-description">
            Our journey is about more than reaching
            the summit. It is about growing together,
            discovering new possibilities and leaving
            a positive impact along the way.
          </p>
        </header>

        {/* Four club values */}
        <div className="mhc-values-grid">
          {clubValues.map(
            ({
              number,
              icon: Icon,
              title,
              description,
            }) => (
              <article
                key={number}
                className="mhc-values-card"
              >
                <div className="mhc-values-card-top">
                  <div className="mhc-values-icon">
                    <Icon
                      size={27}
                      aria-hidden="true"
                    />
                  </div>

                  <span
                    className="mhc-values-number"
                    aria-hidden="true"
                  >
                    {number}
                  </span>
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <div
                  className="mhc-values-card-line"
                  aria-hidden="true"
                />
              </article>
            ),
          )}
        </div>

        {/* Membership call to action */}
        <div className="mhc-values-cta">
          <div className="mhc-values-cta-copy">
            <p className="mhc-values-cta-kicker">
              Be part of the journey
            </p>

            <h3>
              Your next adventure starts here.
            </h3>

            <p className="mhc-values-cta-description">
              Discover our membership opportunities
              and take the next step with Mora Hiking Club.
            </p>
          </div>

          <Link
            href="/membership"
            className="mhc-values-button"
          >
            Explore Membership

            <ArrowRight
              size={19}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}