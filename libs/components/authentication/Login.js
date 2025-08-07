"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import users from "/resources/auth.json";
import EyeOpen from "@assets/icon/EyesOpen";
import EyeClosed from "@assets/icon/EyesClosed";

const LoginView = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { pathname } = router;
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    const user = users.users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      if (user.role === "individu") {
        router.push("/dashboard/portfolio");
      } else if (user.role === "institusi") {
        router.push("/dashboard/portfolio");
      } else if (user.role === "penerbit") {
        router.push("/dashboard-penerbit");
      }
      alert("Berhasil Login");
    } else {
      alert("Periksa kembali Email dan Password anda");
    }
  };

  const handlePasswordVisibilityToggle = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFD]">
      <title>Login | Propertree</title>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="text-center mb-8">
          <img
            src="/logo/logopropertree.png"
            loading="lazy"
            className="w-48 h-auto cursor-pointer mx-auto"
            onClick={() => router.push("/")}
          />
        </div>
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg w-full max-w-md mx-auto space-y-5">
          <p className="text-xl font-medium text-center text-[#333333]">
            Masuk
          </p>
          <div className="text-center text-sm">
            <p className="text-gray-600">
              Belum punya akun?{" "}
              <a
                className="text-[#1E50AF] font-semibold hover:underline"
                href="/register"
              >
                Daftar Sekarang
              </a>
            </p>
          </div>
          <div className="space-y-2">
            <p className="font-normal text-sm">Email</p>
            <input
              type="text"
              placeholder="propertree@gmail.com"
              className="w-full rounded-md border p-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="space-y-2 relative">
            <p className="font-normal text-sm">Kata Sandi</p>
            <div className="relative flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Masukan Kata Sandi"
                className="w-full border rounded-md p-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div
                className="absolute right-3 items-center cursor-pointer text-gray-400"
                onClick={handlePasswordVisibilityToggle}
              >
                {showPassword ? (
                  <EyeOpen width={24} height={24} />
                ) : (
                  <EyeClosed width={24} height={24} />
                )}
              </div>
            </div>
          </div>
          <div className="text-right">
            <a href="/forget-password" className="font-medium text-sm text-[#1E50AF] hover:underline">
              Lupa Kata Sandi?
            </a>
          </div>
          <button
            className="bg-[#1E50AF] text-white font-semibold py-2.5 px-4 rounded-md w-full hover:bg-opacity-90 transition-colors"
            onClick={handleLogin}
          >
            Masuk
          </button>
          <div className="text-center text-xs text-slate-500 leading-relaxed">
            <p>
              Dengan masuk atau mendaftar, saya menyetujui <br />
              <span className="font-semibold text-[#3A67C1] cursor-pointer hover:underline">
                Ketentuan Pengguna
              </span>
              {` `}serta{` `}
              <span className="font-semibold text-[#3A67C1] cursor-pointer hover:underline">
                Kebijakan Privasi
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginView;