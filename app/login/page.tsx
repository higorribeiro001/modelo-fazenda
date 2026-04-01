"use client";

import Image from "next/image";
import Farm from "../../public/images/fazenda.jpg";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/auth";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await login(email, password);
      router.replace("/dashboard");
    } catch {
      setError("Email ou senha inválidos.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-background w-full min-h-screen text-primary">
      <div className="flex min-h-screen items-center justify-center bg-background font-sans dark:bg-black">
        <div className="w-full max-w-md p-5">
          <div className="flex flex-col items-center gap-4 rounded-md bg-background-secondary p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Image
                src={Farm}
                alt="fazenda"
                width={70}
                height={70}
                className="px-3 py-2"
                style={{
                  height: 62,
                  borderRadius: "50%",
                  objectFit: "cover",
                }}
              />
              <h1 className="text-[36px] uppercase">Fazenda</h1>
            </div>

            <h2 className="my-2 text-[20px] uppercase">Login</h2>

            <form onSubmit={onSubmit} className="w-full space-y-3">
              <input
                className="w-full rounded border p-2"
                placeholder="Digite seu email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <div className="space-y-2">
                <input
                  className="w-full rounded border p-2"
                  placeholder="Digite sua senha"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <button
                  type="button"
                  className="text-sm underline"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Ocultar senha" : "Mostrar senha"}
                </button>
              </div>

              {error ? <p className="text-sm text-red-600">{error}</p> : null}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded border p-2 disabled:opacity-50"
              >
                {loading ? "Entrando..." : "Entrar"}
              </button>
            </form>

            <div className="flex w-full justify-center">
              <span className="text-acent text-center text-[14px]">
                © concrem | 2026
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}