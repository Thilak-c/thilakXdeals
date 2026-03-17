"use client";

import { useState } from "react";
import { Id } from "@/convex/_generated/dataModel";
import { ChevronDown, Trash2, ShoppingCart, Clock, CheckCircle, XCircle, X } from "lucide-react";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

type GameId = {
  _id: Id<"gameIds">;
  uid: string;
  gameId?: string;
  profileImageId?: Id<"_storage">;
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

export default function GameIdCard({
  gameId,
  onDelete,
  onSell,
}: {
  gameId: GameId;
  onDelete: (id: Id<"gameIds">) => void;
  onSell: (gameId: GameId) => void;
}) {
  const [showDetails, setShowDetails] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const changeStatus = useMutation(api.gameIds.changeStatus);
  const imageUrl = useQuery(
    api.files.getImageUrl,
    gameId.profileImageId ? { storageId: gameId.profileImageId } : "skip"
  );

  const handleStatusChange = async (newStatus: "available" | "in_progress" | "reserved") => {
    await changeStatus({ id: gameId._id, status: newStatus });
  };

  const profit = gameId.realSellPrice 
    ? gameId.realSellPrice - gameId.buyingPrice 
    : gameId.expectedSellingPrice - gameId.buyingPrice;

  return (
    <>
      <div className="bg-white rounded-xl border border-neutral-200 overflow-hidden hover:border-neutral-300 transition-all group">
        <div className="p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              {imageUrl ? (
                <img 
                  src={imageUrl} 
                  alt="" 
                  className="w-10 h-10 rounded-lg object-cover cursor-pointer hover:ring-2 hover:ring-neutral-300 transition-all" 
                  onClick={() => setShowImageModal(true)}
                />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center text-xs font-medium text-neutral-500">
                  {gameId.uid.slice(0, 2)}
                </div>
              )}
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-neutral-900">{gameId.uid}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    gameId.status === "available" ? "bg-green-50 text-green-700" :
                    gameId.status === "sold" ? "bg-neutral-100 text-neutral-600" :
                    gameId.status === "in_progress" ? "bg-blue-50 text-blue-700" :
                    "bg-yellow-50 text-yellow-700"
                  }`}>
                    {gameId.status === "in_progress" ? "in progress" : gameId.status}
                  </span>
                </div>
                <p className="text-sm text-neutral-500">{gameId.sellerName}</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {gameId.status === "available" && (
                <>
                  <button onClick={() => onSell(gameId)} className="p-2 hover:bg-green-50 rounded-lg transition-all hover:scale-110 active:scale-95" title="Sell">
                    <ShoppingCart className="w-4 h-4 text-green-600" />
                  </button>
                  <button onClick={() => handleStatusChange("in_progress")} className="p-2 hover:bg-blue-50 rounded-lg transition-all hover:scale-110 active:scale-95" title="In Progress">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </button>
                </>
              )}
              {gameId.status === "in_progress" && (
                <>
                  <button onClick={() => onSell(gameId)} className="p-2 hover:bg-green-50 rounded-lg transition-all hover:scale-110 active:scale-95" title="Sold">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </button>
                  <button onClick={() => handleStatusChange("available")} className="p-2 hover:bg-neutral-50 rounded-lg transition-all hover:scale-110 active:scale-95" title="Available">
                    <XCircle className="w-4 h-4 text-neutral-600" />
                  </button>
                </>
              )}
              <button onClick={() => setShowDetails(!showDetails)} className="p-2 hover:bg-neutral-50 rounded-lg transition-all">
                <ChevronDown className={`w-4 h-4 text-neutral-600 transition-transform ${showDetails ? "rotate-180" : ""}`} />
              </button>
              <button onClick={() => onDelete(gameId._id)} className="p-2 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                <Trash2 className="w-4 h-4 text-red-600" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div>
              <span className="text-neutral-500">Buy</span>
              <span className="ml-2 font-medium text-neutral-900">₹{gameId.buyingPrice}</span>
            </div>
            <div>
              <span className="text-neutral-500">{gameId.realSellPrice ? "Sold" : "Expected"}</span>
              <span className="ml-2 font-medium text-neutral-900">₹{gameId.realSellPrice || gameId.expectedSellingPrice}</span>
            </div>
            <div>
              <span className="text-neutral-500">Profit</span>
              <span className={`ml-2 font-medium ${profit >= 0 ? "text-green-600" : "text-red-600"}`}>₹{profit}</span>
            </div>
          </div>

          {showDetails && (
            <div className="mt-5 pt-5 border-t border-neutral-100 space-y-4 animate-in fade-in duration-200">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-neutral-500 mb-1">Gmail</p>
                  <p className="text-neutral-900 font-mono text-xs">{gameId.gmailId}</p>
                </div>
                <div>
                  <p className="text-neutral-500 mb-1">Password</p>
                  <p className="text-neutral-900 font-mono text-xs">{gameId.password}</p>
                </div>
                {gameId.backupGmail && (
                  <div>
                    <p className="text-neutral-500 mb-1">Backup Gmail</p>
                    <p className="text-neutral-900 font-mono text-xs">{gameId.backupGmail}</p>
                  </div>
                )}
                {gameId.backupPassword && (
                  <div>
                    <p className="text-neutral-500 mb-1">Backup Password</p>
                    <p className="text-neutral-900 font-mono text-xs">{gameId.backupPassword}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && imageUrl && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200"
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh]">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute -top-12 right-0 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>
            <img 
              src={imageUrl} 
              alt="Profile" 
              className="max-w-full max-h-[90vh] rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </>
  );
}
