import React from "react";

export default function ProductCard({ product, onEdit, onDelete, showActions = true }) {
  const [confirmOpen, setConfirmOpen] = React.useState(false);

  React.useEffect(() => {
    document.body.style.overflow = confirmOpen ? "hidden" : "auto";
  }, [confirmOpen]);

  const handleDelete = () => {
    setConfirmOpen(false);
    onDelete?.();
  };

  return (
    <>
      <div className="card flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 p-4 sm:p-5">
        {/* Image */}
        <div className="flex-shrink-0 w-full sm:w-36 h-36 sm:h-36 flex items-center justify-center rounded-lg bg-[#2A2A2D] overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="object-cover w-full h-full rounded-lg"
            />
          ) : (
            <div className="opacity-60 text-[#B0B0B0] text-center">No Image</div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h4 className="font-semibold text-lg text-[#F5F5F5]">{product.name}</h4>
            <div className="text-sm text-[#B0B0B0] mt-1">
              {product.category} • {product.stock} in stock
              {product.stock < 5 && <span className="badge badge-low ml-2">Low</span>}
            </div>
            <p className="mt-2 text-sm text-[#B0B0B0] leading-snug">{product.description}</p>
          </div>

          {/* Actions */}
          {showActions && (onEdit || onDelete) && (
            <div className="mt-3 flex flex-col sm:flex-row sm:justify-start gap-2 sm:gap-3">
              {onEdit && (
                <button
                  onClick={onEdit}
                  className="btn-secondary flex-1 sm:flex-none w-full sm:w-auto flex items-center justify-center gap-1"
                >
                  Edit
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => setConfirmOpen(true)}
                  className="btn-primary flex-1 sm:flex-none w-full sm:w-auto flex items-center justify-center gap-1"
                >
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Confirm Modal */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#1E1E1E] p-6 rounded-xl w-full max-w-md border border-white/10 shadow-xl text-center">
            <h3 className="text-lg font-semibold text-white">Confirm Delete</h3>
            <p className="text-sm text-gray-300 mt-2">
              Delete <span className="font-semibold">{product.name}</span>?
            </p>
            <div className="mt-5 flex flex-col sm:flex-row justify-center gap-3">
              <button
                className="px-4 py-2 rounded-md bg-white/10 text-white hover:bg-white/20 transition w-full sm:w-auto"
                onClick={() => setConfirmOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 rounded-md bg-[#FF6B6B] text-white hover:bg-[#FF7B7B] transition w-full sm:w-auto"
                onClick={handleDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
