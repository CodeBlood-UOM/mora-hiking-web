import Image from "next/image";
import {
  ArrowDownRight,
  Compass,
  Mountain,
  UsersRound,
} from "lucide-react";

import "@/styles/about.css";

const highlights = [
  {
    icon: Mountain,
    title: "Explore beyond boundaries",
    description:
      "Discover new landscapes and embrace the challenges of the outdoors.",
  },
  {
    icon: UsersRound,
    title: "Grow together",
    description:
      "Build meaningful connections through shared adventures and experiences.",
  },
  {
    icon: Compass,
    title: "Find new perspectives",
    description:
      "Step outside your comfort zone and discover what lies beyond the familiar.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mhc-about-section"
    >
      <div className="mhc-about-container">
        <div className="mhc-about-mainGrid">
          {/* Club introduction */}
          <div className="mhc-about-content">
            <div className="mhc-about-eyebrow">
              <span className="mhc-about-eyebrowLine" />
              About us
            </div>

            <h2
              id="about-title"
              className="mhc-about-title"
            >
              More than a club.
              <span>A journey together.</span>
            </h2>

            <p className="mhc-about-lead">
              Every trail begins with a single step.
              Every adventure brings us closer together.
            </p>

            <p className="mhc-about-description">
              Mora Hiking Club brings together members
              of the University of Moratuwa community
              who share a passion for hiking, exploration
              and the natural world.
            </p>

            <p className="mhc-about-description">
              Through outdoor experiences, teamwork and
              responsible exploration, we encourage our
              members to challenge themselves, appreciate
              nature and create lasting memories beyond
              the university.
            </p>

            <a
              href="#what-we-do"
              className="mhc-about-exploreLink"
            >
              Discover what we do

              <ArrowDownRight
                size={20}
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Branded mountain illustration */}
          <div className="mhc-about-visual">
            <div
              className="mhc-about-visualGrain"
              aria-hidden="true"
            />

            <svg
              className="mhc-about-mountainArt"
              viewBox="0 0 600 540"
              preserveAspectRatio="xMidYMax slice"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="420"
                cy="125"
                r="85"
                fill="#45AC32"
                opacity="0.12"
              />

              <circle
                cx="420"
                cy="125"
                r="110"
                stroke="#A9BDB4"
                strokeOpacity="0.16"
              />

              <path
                d="M0 310L110 175L190 250L325 90L480 260L600 150V540H0Z"
                fill="#0B4A3C"
              />

              <path
                d="M0 370L130 245L220 320L355 185L460 290L600 220V540H0Z"
                fill="#06382D"
              />

              <path
                d="M0 440L125 345L245 410L365 310L480 375L600 305V540H0Z"
                fill="#031A15"
              />

              <path
                d="M325 90L278 146L310 134L325 151L344 128L370 143Z"
                fill="#A9BDB4"
                opacity="0.65"
              />

              <path
                d="M290 540C120 475 470 445 330 390C190 335 410 310 355 185"
                stroke="#45AC32"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="5 10"
                opacity="0.8"
              />

              <g
                stroke="#A9BDB4"
                strokeOpacity="0.09"
              >
                <ellipse
                  cx="90"
                  cy="110"
                  rx="130"
                  ry="60"
                />

                <ellipse
                  cx="90"
                  cy="110"
                  rx="160"
                  ry="85"
                />

                <ellipse
                  cx="90"
                  cy="110"
                  rx="190"
                  ry="110"
                />
              </g>
            </svg>

            <div className="mhc-about-visualBrand">
              <Image
                src="/brand/icon-white.png"
                alt=""
                width={64}
                height={64}
                className="mhc-about-clubIcon"
              />

              <div>
                <p>Mora Hiking Club</p>
                <span>University of Moratuwa</span>
              </div>
            </div>

            <div className="mhc-about-visualCaption">
              <span className="mhc-about-captionLine" />

              <p>The Trail Never Ends.</p>

              <span className="mhc-about-captionSubtitle">
                Explore. Connect. Discover.
              </span>
            </div>
          </div>
        </div>

        {/* Club highlights */}
        <div className="mhc-about-highlights">
          {highlights.map(
            ({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="mhc-about-highlight"
              >
                <div className="mhc-about-highlightIcon">
                  <Icon
                    size={25}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
