import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Earn Recognition",
    description:
      "Celebrate your hiking milestones and outdoor accomplishments.",
  },
  {
    number: "02",
    title: "Submit Certificates",
    description:
      "Share evidence of your achievements for administrator review.",
  },
  {
    number: "03",
    title: "Climb the Rankings",
    description:
      "Earn points for approved achievements and discover our top adventurers.",
  },
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="w-full bg-emerald-50 px-5 py-20 text-gray-800 md:px-8"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mx-auto mb-12 max-w-2xl text-center">

          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
            Mora Hiking Club
          </p>

          <h2 className="mt-4 text-3xl font-bold text-emerald-950 md:text-5xl">
            Every Adventure Counts
          </h2>

          <p className="mt-5 text-base leading-relaxed text-gray-600">
            Celebrate your achievements, earn recognition
            and climb the leaderboard.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-3">

          {features.map((feature) => (
            <article
              key={feature.number}
              className="rounded-2xl border border-emerald-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-xl font-bold text-emerald-700">
                {feature.number}
              </div>

              <h3 className="text-xl font-bold text-emerald-950">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {feature.description}
              </p>
            </article>
          ))}

        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            href="/achievements"
            className="rounded-lg bg-emerald-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800"
          >
            Explore Achievements
          </Link>

          <Link
            href="/leaderboard"
            className="rounded-lg border border-emerald-700 bg-white px-6 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
          >
            View Leaderboard
          </Link>

        </div>

      </div>
    </section>
  );
}