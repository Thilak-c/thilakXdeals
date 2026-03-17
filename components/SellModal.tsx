"use client";

import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { X } from "lucide-react";

type GameId = {
  _id: Id<"gameIds">;
  uid: string;
  expectedSellingPrice: number;
};

export default function SellModal({ gameId, onClose }: { gameId: GameId; onClose: () => void }) {
  const markAsSold = useMutation(api.gameIds.markAsSold);
  const [formData, setFormData] = useState({
    buyerName: "",
    buyerNumber: "",
    buyerRegion: "",
    buyerReason: "",
    buyerInstaId: "",
    realSellPrice: gameId.expectedSellingPrice.toString(),
    paymentMethod: "online" as "online" | "cash",
    paymentHandler: "Thilak" as "Thilak" | "Shubam",
    paymentNumber: "",
    paymentNote: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await markAsSold({
        id: gameId._id,
        buyerName: formData.buyerName,
        buyerNumber: formData.buyerNumber,
        buyerRegion: formData.buyerRegion || undefined,
        buyerReason: formData.buyerReason,
        buyerInstaId: formData.buyerInstaId || undefined,
        realSellPrice: parseFloat(formData.realSellPrice),
        paymentMethod: formData.paymentMethod,
        paymentHandler: formData.paymentHandler,
        paymentNumber: formData.paymentNumber || undefined,
        paymentNote: formData.paymentNote || undefined,
      });
      onClose();
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = "w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 text-sm focus:outline-none focus:border-neutral-400 transition-colors";
  const labelClass = "block text-xs text-neutral-500 mb-2";

  return (
    <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto border border-neutral-200 shadow-xl animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-light text-neutral-900">Sell Game ID</h2>
            <p className="text-sm text-neutral-500 mt-1">UID: {gameId.uid}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-neutral-50 rounded-lg transition-colors">
            <X className="w-5 h-5 text-neutral-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Buyer Name *</label>
              <input type="text" name="buyerName" value={formData.buyerName} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Buyer Number *</label>
              <input type="text" name="buyerNumber" value={formData.buyerNumber} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Buyer Region</label>
              <input type="text" name="buyerRegion" value={formData.buyerRegion} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Buyer Instagram ID</label>
              <input type="text" name="buyerInstaId" value={formData.buyerInstaId} onChange={handleChange} className={inputClass} />
            </div>
          </div>

          <div>
            <label className={labelClass}>Reason for Buying *</label>
            <textarea name="buyerReason" value={formData.buyerReason} onChange={handleChange} required rows={2} className={inputClass + " resize-none"} />
          </div>

          <div>
            <label className={labelClass}>Real Sell Price *</label>
            <input type="number" name="realSellPrice" value={formData.realSellPrice} onChange={handleChange} required step="0.01" className={inputClass} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Payment Method *</label>
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} required className={inputClass}>
                <option value="online">Online</option>
                <option value="cash">Cash</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Payment Handler *</label>
              <select name="paymentHandler" value={formData.paymentHandler} onChange={handleChange} required className={inputClass}>
                <option value="Thilak">Thilak</option>
                <option value="Shubam">Shubam</option>
              </select>
            </div>
          </div>

          <div>
            <label className={labelClass}>Payment Number</label>
            <input type="text" name="paymentNumber" value={formData.paymentNumber} onChange={handleChange} className={inputClass} />
          </div>

          <div>
            <label className={labelClass}>Payment Note</label>
            <textarea name="paymentNote" value={formData.paymentNote} onChange={handleChange} rows={2} className={inputClass + " resize-none"} />
          </div>

          <div className="flex gap-3 pt-4">
            <button type="submit" className="flex-1 bg-neutral-900 text-white py-3 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-colors">
              Mark as Sold
            </button>
            <button type="button" onClick={onClose} className="flex-1 bg-neutral-100 text-neutral-900 py-3 rounded-lg text-sm font-medium hover:bg-neutral-200 transition-colors">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
