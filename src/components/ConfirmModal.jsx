import React, { useEffect } from 'react';

export default function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
  // Lock scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto';
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-0">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"></div>

      {/* Modal content */}
      <div className="relative bg-[#1A1A1A] border border-white/10 p-6 rounded-xl w-full max-w-md shadow-lg z-10 transform transition-transform duration-200 scale-100 sm:scale-100">
        <h2 className="text-xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-gray-300 mt-2">{message}</p>

        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-md bg-white/10 hover:bg-white/20 text-white w-full sm:w-auto"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-md bg-[#FF6F61] hover:bg-[#ff5b4c] text-white font-semibold w-full sm:w-auto"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
