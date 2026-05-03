import Link from "next/link";
import { getAllProducts, getProductCount } from "@/libs/product/action";

export default async function DashboardPage() {
  // Fetch recent products (page 1, limit 5) and total count
  const [recentProducts, totalProducts] = await Promise.all([
    getAllProducts("", 1, 5),
    getProductCount(""),
  ]);

  // Calculate total stock
  const totalStock = recentProducts.reduce((sum, product) => sum + product.stock, 0);

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Dashboard Inventaris</h1>
        <p className="text-xl text-gray-600">Kelola stok produk dengan mudah</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-xl">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 6m0 0l-8-6m8 6V7" />
              </svg>
            </div>
            <div className="ml-6">
              <p className="text-sm font-medium text-gray-600">Total Produk</p>
              <p className="text-3xl font-bold text-gray-900">{totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-xl">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2-1 2c1.657 0 3-.895 3-2s-1.343-2 1-2zM9.657 5.757c-.12-.44-.36-.78-.717-1.007A2 2 0 006.172 5H5c-.556 0-1 .444-1 1s.444 1 1 1h1.172a2 2 0 00.717-1.007l.36-.66zm8.071 0l.36.66A2 2 0 0018.828 7H20c.556 0 1-.444 1-1s-.444-1-1-1h-1.828a2 2 0 00-.717 1.007l-.36.66z" />
              </svg>
            </div>
            <div className="ml-6">
              <p className="text-sm font-medium text-gray-600">Total Stok</p>
              <p className="text-3xl font-bold text-gray-900">{totalStock.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-3 bg-indigo-100 rounded-xl">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div className="ml-6">
              <p className="text-sm font-medium text-gray-600">Quick Action</p>
              <Link href="/dashboard/product" className="text-3xl font-bold text-indigo-600 hover:text-indigo-700">
                Kelola Produk →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Products */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">Produk Terbaru</h3>
          <p className="text-gray-600">5 produk terakhir ditambahkan</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase">Nama</th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase">Harga</th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase">Stok</th>
              </tr>
            </thead>
            <tbody>
              {recentProducts.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                    Belum ada produk
                  </td>
                </tr>
              ) : (
                recentProducts.map((product) => (
                  <tr key={product.id} className="border-t border-gray-100 hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">{product.id}</td>
                    <td className="px-6 py-4">{product.name}</td>
                    <td className="px-6 py-4 text-right font-medium text-gray-900">
                      Rp {product.price.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">
                        {product.stock}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {recentProducts.length > 0 && (
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <Link
              href="/dashboard/product"
              className="text-blue-600 hover:text-blue-700 font-medium flex items-center"
            >
              Lihat Semua Produk →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
