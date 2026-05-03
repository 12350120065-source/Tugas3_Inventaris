"use server";
import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";
import pool from "@/libs/db";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function authenticate(formData) {
    try {
        await signIn("credentials", {
            username: formData.get("username"), // Mengambil username dari form
            password: formData.get("password"), // Mengambil password dari form
redirectTo: "/dashboard",
        });
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return "Username atau Password salah.";
                default:
                    return "Terjadi kesalahan sistem.";
            }
        }
        throw error;
    }
}


export async function handleLogout() {
    await signOut({ redirectTo: "/login" });
}

export async function registerUser(formData) {
    const name = formData.get("name");
    const username = formData.get("username");
    const password = formData.get("password");

    // Parse values to strings and trim
    const nameStr = name?.toString().trim();
    const usernameStr = username?.toString().trim();
    const passwordStr = password?.toString();

    if (!nameStr || !usernameStr || !passwordStr) {
        return "Semua field harus diisi.";
    }

    try {
        const [existingUser] = await pool.query(
            "SELECT * FROM users WHERE username = ?",
            [usernameStr],
        );
        if (existingUser.length > 0) {
            return "Username sudah digunakan.";
        }

        const hashedPassword = await bcrypt.hash(passwordStr, 10);

        await pool.query(
            "INSERT INTO users (name, username, password) VALUES (?, ?, ?)",
            [nameStr, usernameStr, hashedPassword]
        );
        
        // Revalidate the login page to refresh the data
        return "User berhasil didaftarkan. Silakan login dengan akun baru.";
    } catch (error) {
        console.error("Registration Error:", error);
        return "Gagal melakukan Registrasi.";
    }
}
  // 5. Redirect ke halaman login setelah sukses  redirect("/login?message=Registrasi Berhasil, silakan login.");}  