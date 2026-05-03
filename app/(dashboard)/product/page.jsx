import { getAllProducts, deleteProduct, getProductCount } from "@/libs/product/action";
import { redirect } from "next/navigation";
import DeleteModal from "./components/DeleteModal";
import Link from "next/link";

export default async function Page({ searchParams }) {
    const search = searchParams?.search || "";
    const currentPage = Number(searchParams?.page) || 1;
    const limit = 3;

    const [products, totalItems] = await Promise.all([
        getAllProducts(search, currentPage, limit),
        getProductCount(search),
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Daftar Barang</h2>

                <Link
                    href="/dashboard/product/tambah"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    + Tambah Barang
                </Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg overflow-hidden">
                <table className="w-full">
                    <thead>
                        <tr className="bg-blue-600 text-white">
                            <th className="p-4 text-left">ID</th>
                            <th className="p-4 text-left">Nama</th>
                            <th className="p-4 text-left">Harga</th>
                            <th className="p-4 text-center">Stok</th>
                            <th className="p-4 text-center">Pesan</th>
                            <th className="p-4 text-center">Aksi</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((product) => (
                            <tr key={product.id} className="border-b">
                                <td className="p-4 text-black">{product.id}</td>
                                <td className="p-4 text-black">{product.name}</td>
                                <td className="p-4 text-black">Rp {product.price}</td>
                                <td className="p-4 text-center text-black">{product.stock}</td>
                                <td className="p-4 text-center">
                                    <Link
                                        href={`/dashboard/product/order/${product.id}`}
                                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                                    >
                                        Pesan
                                    </Link>
                                </td>
                                <td className="p-4 text-center space-x-2">
                                    <Link
                                        href={`/dashboard/product/edit/${product.id}`}
                                        className="bg-blue-500 text-white px-3 py-1 rounded"
                                    >
                                        Edit
                                    </Link>

                                    <DeleteModal
                                        productId={product.id}
                                        productName={product.name}
                                        deleteAction={deleteProductAction}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* PAGINATION */}
                <div className="mt-6 flex justify-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                        <Link
                            key={p}
                            href={`?search=${search}&page=${p}`}
                            className={`px-4 py-2 border rounded ${p === currentPage ? "bg-blue-600 text-white" : ""}`}
                        >
                            {p}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}

// DELETE ACTION - reads id from formData
async function deleteProductAction(formData) {
    "use server";
    
    const productId = formData.get("id");
    
    if (!productId) {
        throw new Error("ID produk tidak ditemukan");
    }

    await deleteProduct(parseInt(productId));

    redirect("/dashboard/product");
}
