import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getProductById } from '@/libs/product/action';

export default async function OrderProductPage({ params }) {
    const { id } = await params;
    const productId = parseInt(id);
    const product = await getProductById(productId);

    if (!product) {
        throw new Error('Produk tidak ditemukan');
    }

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white p-8 rounded-xl shadow-lg">
                <div className="mb-8">
                    <Link href="/dashboard/product" className="text-blue-600 hover:underline flex items-center mb-4">
                        ← Kembali ke Daftar Barang
                    </Link>
                    <h1 className="text-3xl font-bold">Pesan {product.name}</h1>
                    <div className="mt-2 text-lg">
                        <p>Harga: Rp {product.price.toLocaleString()}</p>
                        <p>Stok Tersedia: {product.stock}</p>
                    </div>
                </div>
                <form action={handleOrder.bind(null, productId)} className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold mb-2">Nama Customer *</label>
                        <input name="customerName" required className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">No. Telepon</label>
                        <input name="phone" type="tel" className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-2">Jumlah Pesan * (max {product.stock})</label>
                        <input 
                            name="quantity" 
                            type="number" 
                            min="1" 
                            max={product.stock} 
                            required 
                            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500" 
                        />
                    </div>
                    <div className="flex gap-4">
                        <button type="submit" className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold">
                            Konfirmasi Pesanan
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

async function handleOrder(productId, formData) {
    "use server";
    const customerName = formData.get('customerName');
    const phone = formData.get('phone');
    const quantity = parseInt(formData.get('quantity'));

    // TODO: Insert to orders table
    console.log(`Order: Product ${productId}, Customer: ${customerName}, Phone: ${phone}, Qty: ${quantity}`);

    redirect('/dashboard/product');
}
