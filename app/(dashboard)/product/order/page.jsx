import Link from 'next/link';
import { redirect } from 'next/navigation';

export default function OrderPage() {
    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="mb-8">
                    <Link href="/dashboard/product" className="text-blue-600 hover:underline flex items-center mb-4">
                        ← Kembali ke Daftar Barang
                    </Link>
                    <h1 className="text-3xl font-bold">Pesan Barang</h1>
                    <p className="text-gray-600">Form pesan barang untuk produk</p>
                </div>
                <form action={handleOrder} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2">Nama Customer *</label>
                        <input name="customerName" required className="w-full p-3 border rounded-lg" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">Jumlah Pesan *</label>
                        <input name="quantity" type="number" min="1" required className="w-full p-3 border rounded-lg" />
                    </div>
                    <div className="flex gap-4">
                        <button type="submit" className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700">
                            Pesan Sekarang
                        </button>
                        <Link href="/dashboard/product" className="flex-1 bg-gray-500 text-white py-3 rounded-lg text-center hover:bg-gray-600">
                            Batal
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

async function handleOrder(formData) {
    "use server";
    // TODO: Save order to DB
    console.log("Order placed:", formData);
    redirect("/dashboard/product");
}
