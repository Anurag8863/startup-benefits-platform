"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col items-center justify-center text-center"
    >
      <h1 className="text-4xl font-bold mb-4">
        Startup Benefits Platform 🚀
      </h1>

      <p className="text-gray-600 mb-6">
        Exclusive SaaS deals for early-stage startups
      </p>

      <Link
        href="/deals"
        className="px-6 py-3 bg-black text-white rounded"
      >
        Explore Deals
      </Link>
    </motion.main>
  );
}