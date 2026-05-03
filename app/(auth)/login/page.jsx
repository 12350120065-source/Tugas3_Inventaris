"use client";
import { useState } from "react";
import { authenticate, registerUser } from "@/libs/auth/action";

export default function LoginPage() {
    const [errorMessage, setErrorMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");

    const handleLogin = async (formData) => {
        setIsLoading(true);
        setErrorMessage("");
        const error = await authenticate(formData);
        if (error) {
            setErrorMessage(error);
        }
        setIsLoading(false);
    };

    const handleRegister = async (formData) => {
        setIsLoading(true);
        setErrorMessage("");
        setSuccessMessage("");
        
        const result = await registerUser(formData);
        
        if (result && result.includes("berhasil")) {
            setSuccessMessage(result);
            setIsRegisterMode(false);
        } else {
            setErrorMessage(result || "Gagal melakukan registrasi.");
        }
        setIsLoading(false);
    };

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-200">
            <div className="bg-white p-8 rounded-lg shadow-md w-96">
                <h1 className="text-2xl font-bold mb-6 text-center text-blue-600">
                    {isRegisterMode ? "Daftar Akun Baru" : "Login Maju Jaya"}
                </h1>

                {isRegisterMode ? (
                    // REGISTRATION FORM
                    <form className="flex flex-col gap-4" action={handleRegister}>
                        <div>
                            <label className="block mb-1 font-medium text-gray-700">
                                Nama Lengkap
                            </label>
                            <input
                                type="text" 
                                name="name" 
                                required
                                className="w-full border p-2 rounded focus:outline-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-700">
                                Username
                            </label>
                            <input
                                type="text" 
                                name="username" 
                                required
                                className="w-full border p-2 rounded focus:outline-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-700">
                                Password
                            </label>
                            <input 
                                type="password" 
                                name="password" 
                                required
                                className="w-full border p-2 rounded focus:outline-blue-500"
                            />
                        </div>

                        {errorMessage && (
                            <p className="text-red-500 text-sm italic">{errorMessage}</p>
                        )}

                        {successMessage && (
                            <p className="text-green-500 text-sm italic">{successMessage}</p>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-green-600 text-white text-center py-2 rounded hover:bg-green-700 mt-4 block disabled:bg-gray-400"
                        >
                            {isLoading ? "Memproses..." : "Daftar Sekarang"}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setIsRegisterMode(false);
                                setErrorMessage("");
                                setSuccessMessage("");
                            }}
                            className="text-blue-600 text-center py-2 hover:underline"
                        >
                            Sudah punya akun? Login di sini
                        </button>
                    </form>
                ) : (
                    // LOGIN FORM
                    <form className="flex flex-col gap-4" action={handleLogin}>
                        <div>
                            <label className="block mb-1 font-medium text-gray-700">
                                Username
                            </label>
                            <input
                                type="text" name="username" required
                                className="w-full border p-2 rounded focus:outline-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-700">
                                Password
                            </label>
                            <input type="password" name="password" required
                                className="w-full border p-2 rounded focus:outline-blue-500"
                            />
                        </div>

                        {errorMessage && (
                            <p className="text-red-500 text-sm italic">{errorMessage}</p>
                        )}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="bg-blue-600 text-white text-center py-2 rounded hover:bg-blue-700 mt-4 block disabled:bg-gray-400"
                        >
                            {isLoading ? "Memproses..." : "Masuk ke Dashboard"}
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setIsRegisterMode(true);
                                setErrorMessage("");
                                setSuccessMessage("");
                            }}
                            className="text-blue-600 text-center py-2 hover:underline"
                        >
                            Belum punya akun? Daftar di sini
                        </button>
                    </form>
                )}
            </div>
        </main>
    );
}
