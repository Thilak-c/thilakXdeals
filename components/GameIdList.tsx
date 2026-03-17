"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import GameIdCard from "./GameIdCard";
import SellModal from "./SellModal";

type GameId = {
  _id: Id<"gameIds">;
  uid: string;
  gameId?: string;
  profileImage?: string; // Old URL field
  profileImageId?: Id<"_storage">; // New storage ID
  sellerName: string;
  sellerNumber: string;
  sellerRegion?: string;
  sellerReason: string;
  buyerName?: string;
  buyerNumber?: string;
  buyerRegion?: string;
  buyerReason?: string;
  buyerInstaId?: string;
  gmailId: string;
  password: string;
  backupGmail?: string;
  backupPassword?: string;
  buyingPrice: number;
  expectedSellingPrice: number;
  realSellPrice?: number;
  paymentMethod?: "online" | "cash";
  paymentHandler?: "Thilak" | "Shubam";
  paymentNumber?: string;
  paymentNote?: string;
  status: "available" | "sold" | "reserved" | "in_progress";
  createdAt: number;
  soldAt?: number;
};

export default function GameIdList({ gameIds }: { gameIds?: GameId[] }) {
  const [selectedGameId, setSelectedGameId] = useState<GameId | null>(null);
  const [showSellModal, setShowSellModal] = useState(false);
  const removeGameId = useMutation(api.gameIds.remove);

  const handleDelete = async (id: Id<"gameIds">) => {
    if (confirm("Delete this game ID?")) {
      await removeGameId({ id });
    }
  };

  const handleSell = (gameId: GameId) => {
    setSelectedGameId(gameId);
    setShowSellModal(true);
  };

  // Loading skeleton
  if (!gameIds) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-neutral-200 animate-pulse">
            <div className="h-4 bg-neutral-100 rounded w-1/4 mb-4"></div>
            <div className="h-3 bg-neutral-100 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (gameIds.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-neutral-500">No game IDs found</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {gameIds.map((gameId) => (
          <GameIdCard
            key={gameId._id}
            gameId={gameId}
            onDelete={handleDelete}
            onSell={handleSell}
          />
        ))}
      </div>

      {showSellModal && selectedGameId && (
        <SellModal
          gameId={selectedGameId}
          onClose={() => {
            setShowSellModal(false);
            setSelectedGameId(null);
          }}
        />
      )}
    </>
  );
}
