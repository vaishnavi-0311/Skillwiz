"use client";

import { CheckCircle } from "lucide-react";

export default function ThankYouPopup({
  open,
  message,
  onClose,
}: {
  open: boolean;
  message: string;
  onClose: () => void;
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-xl bg-white p-8 text-center shadow-2xl animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <CheckCircle className="mx-auto mb-4 h-14 w-14 text-green-500" />
        <h2 id="thank-you-title" className="mb-2 text-2xl font-bold text-[#00418d]">
          Thank You!
        </h2>
        <p className="mb-6 text-gray-600">{message}</p>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          className="rounded-md bg-[#00418d] px-8 py-2 text-white hover:bg-[#042578]"
        >
          Close
        </button>
      </div>
    </div>
  );
}
