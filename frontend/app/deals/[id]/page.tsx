"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";

type Deal = {
  _id: string;
  title: string;
  description: string;
  access: "public" | "locked";
};

export default function DealDetails() {
  const { id } = useParams();
  const [deal, setDeal] = useState<Deal | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/api/deals/${id}`)
      .then((res) => res.json())
      .then((data) => setDeal(data));
  }, [id]);

  const claimDeal = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login to claim this deal");
      return;
    }

    setLoading(true);
    setMessage("");

    const res = await fetch("http://127.0.0.1:5000/api/claims", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ dealId: id }),
    });

    const data = await res.json();
    setMessage(data.message);
    setLoading(false);
  };

  if (!deal) {
    return <p className="p-8 text-gray-500">Loading deal...</p>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-8 max-w-2xl"
    >
      <h1 className="text-4xl font-bold">{deal.title}</h1>

      <p className="mt-4 text-gray-700">
        {deal.description}
      </p>

      <p className="mt-4 text-sm">
        Access Level:{" "}
        <span
          className={`font-semibold ${
            deal.access === "locked"
              ? "text-red-600"
              : "text-green-600"
          }`}
        >
          {deal.access}
        </span>
      </p>

      <button
        onClick={claimDeal}
        disabled={loading}
        className="mt-6 px-6 py-2 rounded-lg
        bg-black text-white text-sm
        hover:bg-gray-800 transition
        disabled:opacity-50"
      >
        {loading ? "Claiming..." : "Claim Deal"}
      </button>

      {message && (
        <p
          className={`mt-4 text-sm ${
            message.toLowerCase().includes("success")
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </motion.div>
  );
}