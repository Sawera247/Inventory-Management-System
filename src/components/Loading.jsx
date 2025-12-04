// src/components/Loading.jsx
import React from 'react';

export default function Loading() {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="w-16 h-16 border-4 border-[#FF6B6B] border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
}
