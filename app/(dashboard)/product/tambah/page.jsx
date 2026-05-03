import { createProduct } from "@/libs/product/action";
import { redirect } from "next/navigation";
import Link from "next/link";

export default function TambahProductPage() {
    return (
        <div className="max-w-2xl mx-auto mt-10">
            <div className="bg-white p-8 rounded-xl shadow-lg">

                {/* HEADER */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">
                        Tambah Produk Baru
                    </h1>
                    <p className="text-gray-600 mt-2">
                        Masukkan informasi produk yang akan ditambahkan
                    </p>
                </div>

                {/* FORM */}
                <form action={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <label className="text-sm font-semibold text-gray-700 md:text-right md:pr-4">
                            Nama Produk *
                        </label>
                        <div className="md:col-span-2">
                            <input
                                type="text"
                                name="name"
                                placeholder="Nama Produk"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                required
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <label className="text-sm font-semibold text-gray-700 md:text-right md:pr-4">
                            Harga (Rp) *
                        </label>
                        <div className="md:col-span-2">
                            <input
                                type="number"
                                name="price"
                                placeholder="0"
                                min="0"
                                step="1000"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                required
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                        <label className="text-sm font-semibold text-gray-700 md:text-right md:pr-4">
                            Stok *
                        </label>
                        <div className="md:col-span-2">
                            <input
                                type="number"
                                name="stock"
                                placeholder="0"
                                min="0"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
                                required
                            />
                        </div>
                    </div>
                    <div className="flex gap-4 pt-4">
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            Simpan Produk
                        </button>

                        <Link
                            href="/dashboard/product"
                            className="flex-1 bg-gray-500 text-white py-3 px-6 rounded-lg font-semibold text-center hover:bg-gray-600"
                        >
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

// 🔥 SERVER ACTION
async function handleSubmit(formData) {
    "use server";

    const name = formData.get("name")?.toString().trim();
    const price = parseFloat(formData.get("price"));
    const stock = parseInt(formData.get("stock"));

    if (!name) throw new Error("Nama tidak boleh kosong");

    await createProduct({ name, price, stock });

redirect("/dashboard/product");
}