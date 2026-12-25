import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

// Highlighted club benefits displayed in the landing page Join section.
const CLUB_HIGHLIGHTS = [
  {
    title: "Guided Trails",
    description:
      "Join organized hikes and camping sessions with published itineraries and emergency contacts.",
  },
  {
    title: "Member Profile",
    description:
      "Choose a membership category, manage your profile, and track every event application.",
  },
  {
    title: "Achievements",
    description:
      "Submit hike certificates, earn verified points, and appear on the club leaderboard.",
  },
];

export default function JoinSection() {
  return (
    <section
      aria-labelledby="join-section-heading"
      className="bg-cream px-5 py-16"
    >
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="rounded-3xl bg-forest px-6 py-10 text-white shadow-sm sm:px-10 sm:py-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-cream/80">
              Join Mora Hiking Club
            </p>
            <h2
              id="join-section-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Ready for your next trail?
            </h2>
            <p className="text-base text-cream/90">
              Create your member account to register for upcoming hikes, access
              trip details, and be part of the University of Moratuwa hiking
              community.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/register">
              <Button
                variant="secondary"
                className="bg-cream text-deep hover:bg-white"
              >
                Create an account
              </Button>
            </Link>
            <Link href="/login">
              <Button
                variant="outline"
                className="border-cream/70 text-white hover:bg-white hover:text-deep"
              >
                Sign in
              </Button>
            </Link>
            <Link
              href="/membership"
              className="px-3 py-2 text-sm font-semibold text-cream underline-offset-4 hover:underline"
            >
              View membership plans
            </Link>
          </div>
        </div>

        {/* Quick overview cards showing what members get after registering. */}
        <div className="grid gap-4 sm:grid-cols-3">
          {CLUB_HIGHLIGHTS.map((item) => (
            <Card key={item.title} className="space-y-2 border-forest/15">
              <h3 className="text-base font-semibold text-deep">
                {item.title}
              </h3>
              <p className="text-sm text-deep/75">{item.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
