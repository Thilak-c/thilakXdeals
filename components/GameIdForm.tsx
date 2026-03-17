"use client";

import { useState, useRef } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Upload, X } from "lucide-react";
import { Id } from "@/convex/_generated/dataModel";

export default function GameIdForm({ onSuccess, onCancel }: { onSuccess?: () => void; onCancel?: () => void }) {
  const createGameId = useMutation(api.gameIds.create);
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    uid: "",
    gameId: "",
    sellerName: "",
    sellerNumber: "",
    sellerRegion: "",
    sellerReason: "",
    gmailId: "",
    password: "",
    backupGmail: "",
    backupPassword: "",
    buyingPrice: "",
    expectedSellingPrice: "",
  });
  
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploading(true);
    
    try {
      let profileImageId: Id<"_storage"> | undefined;

      // Upload image if selected
      if (imageFile) {
        const uploadUrl = await generateUploadUrl();
        const result = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": imageFile.type },
          body: imageFile,
        });
        const { storageId } = await result.json();
        profileImageId = storageId;
      }

      await createGameId({
        uid: formData.uid,
        gameId: formData.gameId || undefined,
        profileImageId,
        sellerName: formData.sellerName,
        sellerNumber: formData.sellerNumber,
        sellerRegion: formData.sellerRegion || undefined,
        sellerReason: formData.sellerReason,
        gmailId: formData.gmailId,
        password: formData.password,
        backupGmail: formData.backupGmail || undefined,
        backupPassword: formData.backupPassword || undefined,
        buyingPrice: parseFloat(formData.buyingPrice),
        expectedSellingPrice: parseFloat(formData.expectedSellingPrice),
      });
      
      setFormData({
        uid: "",
        gameId: "",
        sellerName: "",
        sellerNumber: "",
        sellerRegion: "",
        sellerReason: "",
        gmailId: "",
        password: "",
        backupGmail: "",
        backupPassword: "",
        buyingPrice: "",
        expectedSellingPrice: "",
      });
      removeImage();
      onSuccess?.();
    } catch (error) {
      console.error(error);
      alert("Error adding game ID");
    } finally {
      setUploading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const inputClass = "w-full px-4 py-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-neutral-900 text-sm focus:outline-none focus:border-neutral-400 transition-colors";
  const labelClass = "block text-xs text-neutral-500 mb-2";

  return (
    <div className="bg-white rounded-2xl p-8 border border-neutral-200">
      <div className="mb-8">
        <h2 className="text-2xl font-medium text-neutral-900">Add Game ID</h2>
        <p className="text-sm text-neutral-500 mt-1">Fill in the details to add a new game account</p>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        <div>
          <label className="block text-xs uppercase tracking-wider text-neutral-500 font-medium mb-2">Profile Image</label>
          {imagePreview ? (
            <div className="relative inline-block">
              <img src={imagePreview} alt="Preview" className="w-24 h-24 rounded-lg object-cover border-2 border-neutral-200" />
              <button
                type="button"
                onClick={removeImage}
                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div
              onClick={() => fileInputRef.current?.click()}
              className="w-24 h-24 border-2 border-dashed border-neutral-300 rounded-lg flex items-center justify-center cursor-pointer hover:border-neutral-400 hover:bg-neutral-50 transition-all"
            >
              <Upload className="w-6 h-6 text-neutral-400" />
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs uppercase tracking-wider text-neutral-500 font-medium mb-2">UID *</label>
            <input type="text" name="uid" value={formData.uid} onChange={handleChange} required className={inputClass} />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-neutral-500 font-medium mb-2">Game ID</label>
            <input type="text" name="gameId" value={formData.gameId} onChange={handleChange} className={inputClass} />
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-200">
          <h3 className="text-xs uppercase tracking-wider text-neutral-500 font-medium mb-4">Seller Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Name *</label>
              <input type="text" name="sellerName" value={formData.sellerName} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Number *</label>
              <input type="text" name="sellerNumber" value={formData.sellerNumber} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Region</label>
              <input type="text" name="sellerRegion" value={formData.sellerRegion} onChange={handleChange} className={inputClass} />
            </div>
          </div>
          <div className="mt-4">
            <label className={labelClass}>Reason for Selling *</label>
            <textarea name="sellerReason" value={formData.sellerReason} onChange={handleChange} required rows={2} className={inputClass + " resize-none"} />
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-200">
          <h3 className="text-xs uppercase tracking-wider text-neutral-500 font-medium mb-4">Account Credentials</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Gmail ID *</label>
              <input type="email" name="gmailId" value={formData.gmailId} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Password *</label>
              <input type="text" name="password" value={formData.password} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Backup Gmail</label>
              <input type="email" name="backupGmail" value={formData.backupGmail} onChange={handleChange} className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Backup Password</label>
              <input type="text" name="backupPassword" value={formData.backupPassword} onChange={handleChange} className={inputClass} />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-neutral-200">
          <h3 className="text-xs uppercase tracking-wider text-neutral-500 font-medium mb-4">Pricing</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className={labelClass}>Buying Price *</label>
              <input type="number" name="buyingPrice" value={formData.buyingPrice} onChange={handleChange} required step="0.01" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Expected Selling Price *</label>
              <input type="number" name="expectedSellingPrice" value={formData.expectedSellingPrice} onChange={handleChange} required step="0.01" className={inputClass} />
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={uploading}
          className="w-full bg-neutral-900 text-white py-3 rounded-lg text-sm font-medium hover:bg-neutral-800 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? "Uploading..." : "Add Game ID"}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="w-full text-neutral-600 py-3 rounded-lg text-sm font-medium hover:bg-neutral-50 transition-colors">
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}
