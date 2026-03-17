"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import GameIdForm from "@/components/GameIdForm";
import GameIdList from "@/components/GameIdList";
import { Plus } from "lucide-react";

export default function Home() {
  const [filter, setFilter] = useState<"all" | "available" | "sold" | "reserved" | "in_progress">("available");
  const [showForm, setShowForm] = useState(false);
  const gameIds = useQuery(api.gameIds.list, filter === "all" ? {} : { status: filter });

  const stats = {
    available: gameIds?.filter(g => g.status === "available").length || 0,
    inProgress: gameIds?.filter(g => g.status === "in_progress").length || 0,
    revenue: gameIds?.filter(g => g.status === "sold").reduce((sum, g) => sum + (g.realSellPrice || 0), 0) || 0,
  };

  if (showForm) {
    return (
      <main className="min-h-screen bg-neutral-50">
        <div className="max-w-2xl mx-auto px-6 py-12">
          <GameIdForm onSuccess={() => setShowForm(false)} onCancel={() => setShowForm(false)} />
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Header - Clean & Focused */}
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-medium text-neutral-900">Game IDs</h1>
              <div className="flex items-center gap-4 mt-2 text-sm text-neutral-600">
                <span>{stats.available} available</span>
                <span className="text-neutral-300">•</span>
                <span>{stats.inProgress} in progress</span>
                <span className="text-neutral-300">•</span>
                <span>₹{stats.revenue.toLocaleString()} revenue</span>
              </div>
            </div>
            {/* ONE PRIMARY ACTION */}
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-lg hover:bg-neutral-800 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              Add Game ID
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Simple Filters - Secondary Action */}
        <div className="flex items-center gap-2 mb-6">
          {["all", "available", "in_progress", "sold"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-3 py-1.5 text-sm rounded-lg transition-all ${
                filter === status
                  ? "bg-neutral-900 text-white"
                  : "text-neutral-600 hover:bg-neutral-100"
              }`}
            >
              {status === "in_progress" ? "In Progress" : status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* List - Instant Loading */}
        <GameIdList gameIds={gameIds} />
      </div>
    </main>
  );
}
