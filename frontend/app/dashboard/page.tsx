"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Claim = {
  _id: string;
  status: "pending" | "approved";
  deal: {
    title: string;
    description: string;
    access: "public" | "locked";
  };
};

export default function DashboardPage() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("token")
      : null;

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    fetch("http://127.0.0.1:5000/api/claims/my", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setClaims(data);
        setLoading(false);
      });
  }, [token]);

  if (!token) {
    return (
      <p className="p-8 text-red-600">
        Please login to view your dashboard
      </p>
    );
  }

  if (loading) {
    return (
      <p className="p-8 text-gray-500">
        Loading your claimed deals...
      </p>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Your Dashboard</h1>

      {claims.length === 0 ? (
        <p className="text-gray-600">
          You have not claimed any deals yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {claims.map((claim) => (
            <motion.div
              key={claim._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="rounded-2xl border p-6 bg-white shadow-sm"
            >
              <h2 className="text-xl font-semibold">
                {claim.deal.title}
              </h2>

              <p className="mt-2 text-sm text-gray-600">
                {claim.deal.description}
              </p>

              <div className="mt-4 flex items-center gap-3">
                <span
                  className={`px-3 py-1 text-xs rounded-full
                  ${
                    claim.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {claim.status}
                </span>

                <span className="text-xs text-gray-500">
                  {claim.deal.access} deal
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}