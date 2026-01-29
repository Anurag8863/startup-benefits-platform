"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

type Deal = {
  _id: string;
  title: string;
  description: string;
  access: "public" | "locked";
};

export default function DealsPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/deals")
      .then((res) => res.json())
      .then((data) => {
        setDeals(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-8 text-gray-500">Loading deals...</p>;
  }

  return (
    <div className="p-8">
      <h2 className="text-4xl font-bold mb-8">Available Deals</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {deals.map((deal) => (
          <motion.div
            key={deal._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={
              deal.access === "public" ? { scale: 1.04 } : {}
            }
            transition={{ duration: 0.3 }}
            className={`rounded-2xl border p-6 bg-white
              ${
                deal.access === "locked"
                  ? "opacity-60 cursor-not-allowed"
                  : "hover:shadow-xl"
              }`}
          >
            <h3 className="text-xl font-semibold">{deal.title}</h3>

            <p className="mt-2 text-sm text-gray-600">
              {deal.description}
            </p>

            <span
              className={`inline-block mt-4 px-3 py-1 text-xs rounded-full
                ${
                  deal.access === "public"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
            >
              {deal.access}
            </span>

            <div className="mt-5">
              <Link
                href={`/deals/${deal._id}`}
                className="text-sm text-blue-600 hover:underline"
              >
                View Details →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}