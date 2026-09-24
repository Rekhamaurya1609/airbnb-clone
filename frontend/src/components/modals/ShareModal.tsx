"use client";

import React, { useState } from "react";
import { Modal } from "@/components/common/Modal";
import { Copy, Check, MessageSquare, Mail } from "lucide-react";
import { FacebookIcon, TwitterIcon } from "@/components/common/Icons";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  thumbnailUrl: string;
  rating: number;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  title,
  thumbnailUrl,
  rating,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const shareOptions = [
    {
      name: "Copy Link",
      icon: copied ? <Check className="w-5 h-5 text-emerald-600" /> : <Copy className="w-5 h-5" />,
      action: handleCopy,
      highlight: copied,
    },
    {
      name: "Email",
      icon: <Mail className="w-5 h-5" />,
      action: () => window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(window.location.href)}`),
    },
    {
      name: "WhatsApp",
      icon: <MessageSquare className="w-5 h-5" />,
      action: () => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(title + " " + window.location.href)}`),
    },
    {
      name: "Twitter / X",
      icon: <TwitterIcon className="w-5 h-5" />,
      action: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(window.location.href)}`),
    },
    {
      name: "Facebook",
      icon: <FacebookIcon className="w-5 h-5" />,
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`),
    },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Share this place" maxWidth="md">
      <div className="space-y-6">
        {/* Listing preview card */}
        <div className="flex items-center gap-4 p-3 rounded-2xl bg-gray-50 border border-gray-100">
          <img
            src={thumbnailUrl}
            alt={title}
            className="w-16 h-16 rounded-xl object-cover shrink-0"
          />
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-gray-900 truncate">{title}</h4>
            <p className="text-xs text-gray-500 mt-0.5">★ {rating.toFixed(2)} · Serviced apartment</p>
          </div>
        </div>

        {/* Share actions */}
        <div className="grid grid-cols-1 gap-2">
          {shareOptions.map((opt) => (
            <button
              key={opt.name}
              onClick={opt.action}
              className={`flex items-center gap-3.5 p-3 rounded-xl border border-gray-200 text-sm font-medium transition-all text-left cursor-pointer hover:bg-gray-50 ${
                opt.highlight ? "border-emerald-400 bg-emerald-50/50" : ""
              }`}
            >
              <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center shrink-0 text-gray-700">
                {opt.icon}
              </div>
              <div className="flex-1">
                <span className="text-gray-900">{opt.name}</span>
                {opt.highlight && (
                  <span className="text-xs text-emerald-600 ml-2 font-bold">Link copied to clipboard!</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </Modal>
  );
};
