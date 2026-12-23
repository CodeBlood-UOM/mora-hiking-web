"use client";

import Link from "next/link";
import { useState } from "react";

type Member = {
  id: number;
  name: string;
  email: string;
  indexNo: string;
  status: "Active" | "Pending";
};

type Application = {
  id: number;
  name: string;
  event: string;
  date: string;
  status: "Pending" | "Approved" | "Rejected";
};

const initialMembers: Member[] = [
  { id: 1, name: "Kamal Perera", email: "kamal@example.com", indexNo: "240001", status: "Active" },
  { id: 2, name: "Nimal Silva", email: "nimal@example.com", indexNo: "240002", status: "Pending" },
  { id: 3, name: "Amaya Fernando", email: "amaya@example.com", indexNo: "240003", status: "Active" },
  { id: 4, name: "Sahan Jayawardena", email: "sahan@example.com", indexNo: "240004", status: "Pending" },
];

const initialApplications: Application[] = [
  { id: 1, name: "Kamal Perera", event: "Knuckles Hiking", date: "Dec 12, 2026", status: "Pending" },
  { id: 2, name: "Amaya Fernando", event: "Nature Trail", date: "Dec 19, 2026", status: "Approved" },
  { id: 3, name: "Nimal Silva", event: "Sunrise Adventure", date: "Dec 26, 2026", status: "Pending" },
];

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-emerald-100 text-emerald-800",
    Pending: "bg-amber-100 text-amber-800",
    Approved: "bg-green-100 text-green-800",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || ""}`}>
      {status}
    </span>
  );
}

export default function AdminPage() {
  const [members, setMembers] = useState(initialMembers);
  const [applications, setApplications] = useState(initialApplications);
  const [activeTab, setActiveTab] = useState("Overview");

  const updateMember = (id: number, status: Member["status"]) => {
    setMembers((current) =>
      current.map((member) => member.id === id ? { ...member, status } : member)
    );
  };

  const updateApplication = (id: number, status: Application["status"]) => {
    setApplications((current) =>
      current.map((app) => app.id === id ? { ...app, status } : app)
    );
  };

  const pendingMembers = members.filter((m) => m.status === "Pending").length;
  const pendingApplications = applications.filter((a) => a.status === "Pending").length;

  return (
    <main className="min-h-screen bg-white text-gray-800">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
              Mora Hiking Club
            </p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage members and event applications
            </p>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3">
            <p className="text-xs text-gray-500">Administrator</p>
            <p className="font-semibold text-emerald-800">Admin Panel</p>
          </div>
        </header>

        <nav className="mb-8 flex flex-wrap gap-2">
          {["Overview", "Members", "Applications"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-5 py-3 text-sm font-semibold transition ${
                activeTab === tab
                  ? "bg-emerald-700 text-white shadow-md"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-emerald-500 hover:text-emerald-700"
              }`}
            >
              {tab}
            </button>
                    ))}

          <Link
            href="/admin/achievements"
            className="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-600 transition hover:border-emerald-500 hover:text-emerald-700"
          >
            Achievements
          </Link>
        </nav>

        {(activeTab === "Overview" || activeTab === "Members") && (
          <section className="mb-10">
            {activeTab === "Overview" && (
              <>
                <h2 className="mb-5 text-xl font-bold text-gray-900">Overview</h2>
                <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    { label: "Total Members", value: members.length, icon: "👥" },
                    { label: "Pending Members", value: pendingMembers, icon: "⏳" },
                    { label: "Pending Applications", value: pendingApplications, icon: "📋" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <p className="text-2xl">{item.icon}</p>
                      <p className="mt-4 text-sm text-gray-500">{item.label}</p>
                      <p className="mt-1 text-3xl font-bold text-emerald-700">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            <h2 className="mb-5 text-xl font-bold text-gray-900">
              Members Management
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-emerald-50 text-gray-700">
                  <tr>
                    <th className="p-4">Member</th>
                    <th className="p-4">Index Number</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member) => (
                    <tr key={member.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                      <td className="p-4">
                        <p className="font-semibold text-gray-800">{member.name}</p>
                        <p className="text-xs text-gray-500">{member.email}</p>
                      </td>
                      <td className="p-4 text-gray-600">{member.indexNo}</td>
                      <td className="p-4">
                        <StatusBadge status={member.status} />
                      </td>
                      <td className="p-4">
                        <button
                          onClick={() =>
                            updateMember(
                              member.id,
                              member.status === "Active" ? "Pending" : "Active"
                            )
                          }
                          className="rounded-lg border border-emerald-600 px-3 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-700 hover:text-white"
                        >
                          {member.status === "Active" ? "Set Pending" : "Activate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {(activeTab === "Overview" || activeTab === "Applications") && (
          <section>
            <h2 className="mb-5 text-xl font-bold text-gray-900">
              Event Applications
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-emerald-50 text-gray-700">
                  <tr>
                    <th className="p-4">Applicant</th>
                    <th className="p-4">Event</th>
                    <th className="p-4">Date</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applications.map((app) => (
                    <tr key={app.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                      <td className="p-4 font-semibold text-gray-800">{app.name}</td>
                      <td className="p-4 text-gray-600">{app.event}</td>
                      <td className="p-4 text-gray-600">{app.date}</td>
                      <td className="p-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="p-4">
                        {app.status === "Pending" ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => updateApplication(app.id, "Approved")}
                              className="rounded-lg bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-200"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateApplication(app.id, "Rejected")}
                              className="rounded-lg bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-200"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">No action needed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <footer className="mt-12 border-t border-gray-200 pt-6 text-center text-xs text-gray-400">
          Mora Hiking Club Admin Dashboard · Sample data for development
        </footer>
      </div>
    </main>
  );
}
