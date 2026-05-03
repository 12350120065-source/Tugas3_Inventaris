"use client";
import { useState } from "react";

export default function DeleteModal({ productId, productName, deleteAction }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDelete = async (formData) => {
    setIsSubmitting(true);
    await deleteAction(formData);
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
      >
        Hapus
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Konfirmasi Hapus</h3>
            <p className="text-gray-600 mb-6">
              Apakah Anda yakin ingin menghapus <strong>{productName}</strong>? Aksi ini tidak dapat dibatalkan.
            </p>
            <form action={handleDelete} className="flex gap-3 justify-end">
              <input type="hidden" name="id" value={productId} />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                disabled={isSubmitting}
              >
                Batal
              </button>
              <button
                type="submit"
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Menghapus..." : "Hapus"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
