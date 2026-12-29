
"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import type {
  AdminMember,
  Membership,
  MembershipStatus,
  AdminMembershipStatusUpdate,
} from "@/types/admin-membership";

type StatusFilter = "ALL" | MembershipStatus;

const filters: StatusFilter[] = [
  "ALL",
  "PENDING",
  "ACTIVE",
  "REJECTED",
  "EXPIRED",
  "CANCELLED",
];

const statusStyles: Record<MembershipStatus, string> = {
  PENDING: "bg-amber-500/15 text-amber-800 dark:text-amber-300",
  ACTIVE: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-300",
  REJECTED: "bg-red-500/15 text-red-800 dark:text-red-300",
  EXPIRED: "bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
  CANCELLED: "bg-[var(--bg-subtle)] text-[var(--text-secondary)]",
};

function formatMoney(value: string | number) {
  return new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
  }).format(Number(value));
}

function formatDate(value: string | null) {
  if (!value) return "Not available";

  return new Date(value).toLocaleDateString("en-GB");
}

// Preview payment eligibility using the API response.
// The backend makes the final approval decision.
function hasVerifiedPayments(member: AdminMember) {
  return (
    member.fees.length > 0 &&
    member.fees.every(
      (fee) =>
        Number(fee.amount_due) > 0 &&
        fee.fee_status === "PAID" &&
        fee.payments.some(
          (payment) =>
            payment.payment_status === "VERIFIED" &&
            payment.verified_at !== null &&
            Number(payment.amount_paid) >=
              Number(fee.amount_due)
        )
    )
  );
}

export default function AdminMembersPanel() {
  const { token, isAdmin } = useAuth();

  const [members, setMembers] = useState<AdminMember[]>([]);
  const [filter, setFilter] = useState<StatusFilter>("ALL");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [reasons, setReasons] = useState<
    Record<number, string>
  >({});

  const [processingId, setProcessingId] =
    useState<number | null>(null);

  const loadMembers = useCallback(
    async (signal?: AbortSignal) => {
      if (!token || !isAdmin) return;

      try {
        const data = await api<AdminMember[]>(
          "/admin/members",
          { cache: "no-store", signal },
          token
        );

        if (!signal?.aborted) {
          setMembers(data);
          setError("");
        }
      } catch (err) {
        if (!signal?.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load membership applications."
          );
        }
      } finally {
        if (!signal?.aborted) setLoading(false);
      }
    },
    [token, isAdmin]
  );

 useEffect(() => {
  const controller = new AbortController();

  const timeoutId = window.setTimeout(() => {
    void loadMembers(controller.signal);
  }, 0);

  return () => {
    window.clearTimeout(timeoutId);
    controller.abort();
  };
}, [loadMembers]);

  async function refreshMembers() {
    setLoading(true);
    setError("");
    await loadMembers();
  }

  async function updateStatus(
    member: AdminMember,
    status: "ACTIVE" | "REJECTED"
  ) {
    if (!token || !isAdmin || processingId !== null) return;

    const id = member.membership.membership_id;

    if (member.membership.membership_status !== "PENDING") {
      return;
    }

    if (status === "ACTIVE" && !hasVerifiedPayments(member)) {
      setError("Verified payment requirements are not satisfied.");
      return;
    }

    const confirmed = window.confirm(
      `${status === "ACTIVE" ? "Activate" : "Reject"} the membership application for ${member.full_name}?`
    );

    if (!confirmed) return;

    setProcessingId(id);
    setError("");
    setMessage("");

    const payload: AdminMembershipStatusUpdate = {
      membership_status: status,
      change_reason: reasons[id]?.trim() || null,
    };

    try {
      const updated = await api<Membership>(
        `/admin/members/${id}/status`,
        {
          method: "PATCH",
          body: JSON.stringify(payload),
        },
        token
      );

      setMembers((current) =>
        current.map((item) =>
          item.membership.membership_id === id
            ? { ...item, membership: updated }
            : item
        )
      );

      setMessage(
        status === "ACTIVE"
          ? `${member.full_name}'s membership was activated.`
          : `${member.full_name}'s application was rejected.`
      );
    } catch (err) {
      const failure =
        err instanceof Error
          ? err.message
          : "Unable to update membership status.";

      await loadMembers();
      setError(failure);
    } finally {
      setProcessingId(null);
    }
  }

  const query = search.trim().toLowerCase();

  const filteredMembers = members.filter((member) => {
    const matchesStatus =
      filter === "ALL" ||
      member.membership.membership_status === filter;

    const matchesSearch = [
      member.full_name,
      member.email,
      member.university_id ?? "",
    ].some((value) => value.toLowerCase().includes(query));

    return matchesStatus && matchesSearch;
  });

  const statistics = [
    {
      label: "Total Applications",
      value: members.length,
    },
    {
      label: "Pending Applications",
      value: members.filter(
        (item) => item.membership.membership_status === "PENDING"
      ).length,
    },
    {
      label: "Active Memberships",
      value: members.filter(
        (item) => item.membership.membership_status === "ACTIVE"
      ).length,
    },
    {
      label: "Rejected Applications",
      value: members.filter(
        (item) => item.membership.membership_status === "REJECTED"
      ).length,
    },
  ];

  if (!isAdmin) return null;

  return (
    <section className="space-y-6 text-[var(--text-primary)]">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-earth-text)]">
          Membership Administration
        </p>

        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
          Member Management
        </h2>

        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Review membership applications and activate eligible
          memberships after payment verification.
        </p>
      </div>

      {message && (
        <div
          role="status"
          className="rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-4 text-sm text-[var(--brand-accent-text)]"
        >
          {message}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-800 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statistics.map((item) => (
            <Card key={item.label} variant="glass">
              <p className="text-sm text-[var(--text-secondary)]">
                {item.label}
              </p>

              <p className="mt-3 text-3xl font-bold text-[var(--brand-accent-text)]">
                {item.value}
              </p>
            </Card>
          ))}
        </div>
      )}

      <Card variant="glass">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="flex-1">
            <label
              htmlFor="member-search"
              className="mb-2 block text-sm font-semibold"
            >
              Search applications
            </label>

            <input
              id="member-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Name, email or university ID"
              className="min-h-11 w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] text-[var(--text-primary)] px-4 py-3 text-sm focus:outline-2 focus:outline-[var(--brand-accent-text)]"
            />
          </div>

          <Button
            variant="outline"
            onClick={() => void refreshMembers()}
            disabled={loading || processingId !== null}
          >
            Refresh
          </Button>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {filters.map((status) => (
            <button
              key={status}
              type="button"
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                filter === status
                  ? "bg-[#06382D] text-white dark:bg-[#2E641B]"
                  : "bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:bg-[var(--glass-border)]"
              }`}
            >
              {status === "ALL" ? "All Applications" : status}
            </button>
          ))}
        </div>
      </Card>

      {loading ? (
        <Card variant="glass">
          <p role="status" className="text-sm text-[var(--text-secondary)]">
            Loading membership applications...
          </p>
        </Card>
      ) : filteredMembers.length === 0 ? (
        <Card variant="glass">
          <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
            {error
              ? "Membership records could not be displayed."
              : "No matching membership applications found."}
          </p>
        </Card>
      ) : (
        <div className="grid gap-5">
          {filteredMembers.map((member) => {
            const membership = member.membership;
            const id = membership.membership_id;
            const pending =
              membership.membership_status === "PENDING";
            const paymentReady = hasVerifiedPayments(member);
            const processing = processingId === id;

            return (
              <Card key={id} variant="glass">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-earth-text)]">
                      Application #{id}
                    </p>

                    <h3 className="mt-2 text-xl font-bold">
                      {member.full_name}
                    </h3>

                    <p className="mt-1 break-all text-sm text-[var(--text-secondary)]">
                      {member.email}
                    </p>

                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      University ID: {member.university_id ?? "Not provided"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[membership.membership_status]}`}
                  >
                    {membership.membership_status}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl bg-[var(--bg-subtle)] p-4 md:grid-cols-4">
                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Category</p>
                    <p className="mt-1 text-sm font-semibold">
                      {membership.category.category_name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Category Fee</p>
                    <p className="mt-1 text-sm font-semibold">
                      {formatMoney(membership.category.membership_fee)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Applied On</p>
                    <p className="mt-1 text-sm font-semibold">
                      {formatDate(membership.created_at)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[var(--text-muted)]">Expiry Date</p>
                    <p className="mt-1 text-sm font-semibold">
                      {formatDate(membership.end_date)}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold">Fee and Payment Details</h4>

                  {member.fees.length === 0 && (
                    <p className="mt-2 text-sm text-[var(--text-muted)]">
                      No fee records available.
                    </p>
                  )}

                  {member.fees.map((fee) => (
                    <div
                      key={fee.fee_id}
                      className="mt-3 rounded-xl border border-[var(--glass-border)] p-4"
                    >
                      <div className="flex flex-wrap justify-between gap-2">
                        <p className="text-sm font-semibold">
                          Amount Due: {formatMoney(fee.amount_due)}
                        </p>

                        <p className="text-xs font-semibold">
                          {fee.fee_status}
                        </p>
                      </div>

                      {fee.payments.length === 0 && (
                        <p className="mt-3 text-sm text-[var(--text-muted)]">
                          No payment records available.
                        </p>
                      )}

                      {fee.payments.map((payment) => (
                        <div
                          key={payment.payment_id}
                          className="mt-3 rounded-lg bg-[var(--bg-subtle)] p-3 text-sm"
                        >
                          <div className="flex flex-wrap justify-between gap-2">
                            <p className="font-semibold">
                              {formatMoney(payment.amount_paid)}
                            </p>

                            <p className="text-xs font-semibold">
                              {payment.payment_status}
                            </p>
                          </div>

                          <p className="mt-2 text-[var(--text-secondary)]">
                            Method: {payment.payment_method}
                          </p>

                          <p className="break-all text-[var(--text-secondary)]">
                            Reference: {payment.payment_reference ?? "Not provided"}
                          </p>

                          <p className="text-[var(--text-secondary)]">
                            Verified: {formatDate(payment.verified_at)}
                          </p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {pending && (
                  <div className="mt-6 space-y-4 border-t border-[var(--glass-border)] pt-5">
                    <div
                      className={`rounded-xl p-3 text-sm ${
                        paymentReady
                          ? "bg-[var(--bg-subtle)] text-[var(--brand-accent-text)]"
                          : "bg-amber-500/10 text-amber-900 dark:text-amber-200"
                      }`}
                    >
                      {paymentReady
                        ? "Verified payment requirements appear satisfied. Final eligibility is checked by the server."
                        : "Activation requires sufficient verified payments."}
                    </div>

                    <div>
                      <label
                        htmlFor={`reason-${id}`}
                        className="mb-2 block text-sm font-semibold"
                      >
                        Decision Reason (Optional)
                      </label>

                      <textarea
                        id={`reason-${id}`}
                        value={reasons[id] ?? ""}
                        maxLength={500}
                        rows={3}
                        disabled={processingId !== null}
                        onChange={(event) =>
                          setReasons((current) => ({
                            ...current,
                            [id]: event.target.value,
                          }))
                        }
                        placeholder="Enter a reason for this decision..."
                        className="w-full rounded-xl border border-[var(--glass-border)] bg-[var(--bg-subtle)] p-3 text-sm text-[var(--text-primary)] focus:outline-2 focus:outline-[var(--brand-accent-text)]"
                      />
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <Button
                        disabled={!paymentReady || processingId !== null}
                        onClick={() =>
                          void updateStatus(member, "ACTIVE")
                        }
                      >
                        {processing ? "Processing..." : "Activate Member"}
                      </Button>

                      <Button
                        variant="outline"
                        disabled={processingId !== null}
                        onClick={() =>
                          void updateStatus(member, "REJECTED")
                        }
                      >
                        Reject Application
                      </Button>
                    </div>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}
