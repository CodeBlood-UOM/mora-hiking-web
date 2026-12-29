import MembershipHero from "@/components/membership/MembershipHero";

type MemberProfileSkeletonProps = {
  variant?: "profile" | "edit";
};

export default function MemberProfileSkeleton({
  variant = "profile",
}: MemberProfileSkeletonProps) {
  if (variant === "edit") {
    return <EditProfileSkeleton />;
  }

  return (
    <div aria-busy="true">
      <MembershipHero
        compact
        title="My Membership"
        description="Your journey, your membership, your next adventure."
        breadcrumbs={[
          {
            label: "Membership",
            href: "/membership",
          },
          {
            label: "My Profile",
          },
        ]}
      />

      <div className="membership-container membership-profile-content">
        <p
          role="status"
          className="membership-muted mb-6 text-sm"
        >
          Loading your profile...
        </p>

        <div
          aria-hidden="true"
          className="space-y-10"
        >
          {/* Membership status skeleton */}
          <div className="membership-surface flex items-center gap-5 p-6">
            <div className="membership-skeleton-block h-12 w-12 shrink-0 rounded-full" />

            <div className="min-w-0 flex-1 space-y-3">
              <div className="membership-skeleton-block h-3 w-32 max-w-full rounded" />

              <div className="membership-skeleton-block h-6 w-48 max-w-full rounded" />

              <div className="membership-skeleton-block h-4 w-96 max-w-full rounded" />
            </div>
          </div>

          {/* Digital membership card skeleton */}
          <section>
            <div className="mb-6 space-y-3">
              <div className="membership-skeleton-block h-3 w-32 rounded" />

              <div className="membership-skeleton-block h-8 w-56 max-w-full rounded" />

              <div className="membership-skeleton-block h-4 w-72 max-w-full rounded" />
            </div>

            <div className="membership-id-card membership-profile-skeleton-card">
              <div className="membership-id-content">
                <div className="membership-id-header">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="membership-skeleton-block h-14 w-14 shrink-0 rounded-lg" />

                    <div className="min-w-0 space-y-3">
                      <div className="membership-skeleton-block h-5 w-40 max-w-full rounded" />

                      <div className="membership-skeleton-block h-3 w-32 max-w-full rounded" />
                    </div>
                  </div>

                  <div className="membership-skeleton-block h-8 w-24 rounded-full" />
                </div>

                <div className="membership-id-body">
                  <div className="min-w-0">
                    <div className="membership-skeleton-block h-3 w-28 rounded" />

                    <div className="membership-skeleton-block mt-3 h-9 w-64 max-w-full rounded" />

                    <div className="membership-id-fields">
                      {Array.from(
                        { length: 4 },
                        (_, index) => (
                          <div
                            key={index}
                            className="space-y-3"
                          >
                            <div className="membership-skeleton-block h-3 w-24 max-w-full rounded" />

                            <div className="membership-skeleton-block h-5 w-32 max-w-full rounded" />
                          </div>
                        ),
                      )}
                    </div>
                  </div>

                  <div className="membership-skeleton-block h-28 w-28 rounded-lg" />
                </div>

                <div className="membership-id-footer">
                  <div className="space-y-3">
                    <div className="membership-skeleton-block h-4 w-40 max-w-full rounded" />

                    <div className="membership-skeleton-block h-3 w-48 max-w-full rounded" />
                  </div>
                </div>
              </div>
            </div>

            <div className="membership-id-actions">
              <div className="membership-skeleton-block h-11 w-36 rounded-full" />

              <div className="membership-skeleton-block h-3 w-64 max-w-full rounded" />
            </div>
          </section>

          {/* Profile information skeleton */}
          <section>
            <div className="mb-7 space-y-3">
              <div className="membership-skeleton-block h-3 w-28 rounded" />

              <div className="membership-skeleton-block h-8 w-48 rounded" />

              <div className="membership-skeleton-block h-4 w-96 max-w-full rounded" />
            </div>

            <div className="membership-profile-grid">
              <div className="membership-profile-panels">
                {[4, 4, 2].map(
                  (fieldCount, panelIndex) => (
                    <div
                      key={panelIndex}
                      className="membership-surface membership-profile-panel"
                    >
                      <div className="membership-profile-panel-header">
                        <div className="membership-skeleton-block h-12 w-12 shrink-0 rounded-lg" />

                        <div className="min-w-0 flex-1 space-y-3">
                          <div className="membership-skeleton-block h-5 w-44 max-w-full rounded" />

                          <div className="membership-skeleton-block h-3 w-56 max-w-full rounded" />
                        </div>
                      </div>

                      <div className="membership-profile-fields">
                        {Array.from(
                          { length: fieldCount },
                          (_, fieldIndex) => (
                            <div
                              key={fieldIndex}
                              className="space-y-3"
                            >
                              <div className="membership-skeleton-block h-3 w-24 max-w-full rounded" />

                              <div className="membership-skeleton-block h-5 w-40 max-w-full rounded" />
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  ),
                )}
              </div>

              <div className="membership-profile-sidebar">
                <div className="membership-surface membership-profile-panel">
                  <div className="membership-profile-panel-header">
                    <div className="membership-skeleton-block h-12 w-12 shrink-0 rounded-lg" />

                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="membership-skeleton-block h-5 w-40 max-w-full rounded" />

                      <div className="membership-skeleton-block h-3 w-32 max-w-full rounded" />
                    </div>
                  </div>

                  <div className="membership-profile-overview">
                    {Array.from(
                      { length: 5 },
                      (_, index) => (
                        <div key={index}>
                          <div className="membership-skeleton-block h-4 w-24 max-w-full rounded" />

                          <div className="membership-skeleton-block ml-auto h-4 w-28 max-w-full rounded" />
                        </div>
                      ),
                    )}
                  </div>
                </div>

                <div className="membership-profile-adventure membership-profile-skeleton-card">
                  <div className="space-y-5">
                    <div className="membership-skeleton-block h-8 w-8 rounded" />

                    <div className="membership-skeleton-block h-3 w-32 rounded" />

                    <div className="membership-skeleton-block h-7 w-full rounded" />

                    <div className="membership-skeleton-block h-4 w-full rounded" />

                    <div className="membership-skeleton-block h-11 w-36 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function EditProfileSkeleton() {
  return (
    <div aria-busy="true">
      <MembershipHero
        compact
        title="Edit Your Profile"
        description="Keep your information up to date for your next adventure."
        breadcrumbs={[
          {
            label: "Membership",
            href: "/membership",
          },
          {
            label: "My Profile",
            href: "/membership/profile",
          },
          {
            label: "Edit Profile",
          },
        ]}
      />

      <div className="membership-container membership-edit-content">
        <p
          role="status"
          className="membership-muted mb-6 text-sm"
        >
          Loading your profile...
        </p>

        <div aria-hidden="true">
          <div className="membership-edit-intro space-y-3">
            <div className="membership-skeleton-block h-3 w-32 rounded" />

            <div className="membership-skeleton-block h-8 w-56 max-w-full rounded" />

            <div className="membership-skeleton-block h-4 w-96 max-w-full rounded" />
          </div>

          <div className="membership-edit-grid">
            <div className="membership-profile-panels">
              {[4, 4, 2].map(
                (fieldCount, panelIndex) => (
                  <div
                    key={panelIndex}
                    className="membership-surface membership-profile-panel"
                  >
                    <div className="membership-profile-panel-header">
                      <div className="membership-skeleton-block h-12 w-12 shrink-0 rounded-lg" />

                      <div className="min-w-0 flex-1 space-y-3">
                        <div className="membership-skeleton-block h-5 w-44 max-w-full rounded" />

                        <div className="membership-skeleton-block h-3 w-56 max-w-full rounded" />
                      </div>
                    </div>

                    <div className="membership-edit-fields">
                      {Array.from(
                        { length: fieldCount },
                        (_, fieldIndex) => (
                          <div
                            key={fieldIndex}
                            className="min-w-0 space-y-3"
                          >
                            <div className="membership-skeleton-block h-3 w-28 max-w-full rounded" />

                            <div className="membership-skeleton-block h-12 w-full rounded-lg" />
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                ),
              )}
            </div>

            <div className="membership-profile-sidebar">
              <div className="membership-surface membership-profile-panel">
                <div className="membership-profile-panel-header">
                  <div className="membership-skeleton-block h-12 w-12 shrink-0 rounded-lg" />

                  <div className="min-w-0 flex-1 space-y-3">
                    <div className="membership-skeleton-block h-5 w-40 max-w-full rounded" />

                    <div className="membership-skeleton-block h-3 w-32 max-w-full rounded" />
                  </div>
                </div>

                <div className="membership-edit-overview">
                  {[1, 2].map((item) => (
                    <div
                      key={item}
                      className="space-y-3"
                    >
                      <div className="membership-skeleton-block h-3 w-32 max-w-full rounded" />

                      <div className="membership-skeleton-block h-6 w-40 max-w-full rounded" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="membership-profile-adventure membership-profile-skeleton-card">
                <div className="space-y-5">
                  <div className="membership-skeleton-block h-8 w-8 rounded" />

                  <div className="membership-skeleton-block h-3 w-32 rounded" />

                  <div className="membership-skeleton-block h-7 w-full rounded" />

                  <div className="membership-skeleton-block h-4 w-full rounded" />
                </div>
              </div>
            </div>
          </div>

          <div className="membership-surface membership-edit-actions">
            <div className="membership-edit-actions-copy space-y-3">
              <div className="membership-skeleton-block h-5 w-32 rounded" />

              <div className="membership-skeleton-block h-3 w-64 max-w-full rounded" />
            </div>

            <div className="membership-edit-action-buttons">
              <div className="membership-skeleton-block h-11 w-24 rounded-full" />

              <div className="membership-skeleton-block h-11 w-36 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}