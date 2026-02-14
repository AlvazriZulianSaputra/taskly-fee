import { LoginForm } from "@/components/login-form"
import { useAuthStore } from "@/stores/auth-stores"
import type { LoginRequest } from "@/types/user"
import { useNavigate } from "react-router"
import { login } from "@/services/user";
import cookie from "react-cookies";

export default function LoginPage() {
  const navigate = useNavigate()
  const authLogin = useAuthStore((s) => s.login)

  const handleSubmit = (values: LoginRequest) => {
    login(values).then((res) => {
      const apiKey = res?.data?.apiKey ?? "";
      const id = res?.data?.id ?? "";
      const name = res?.data?.name ?? "";
      const email = res?.data?.email ?? "";
      
      // PERBAIKAN: Tambahkan koma setelah apiKey
      cookie.save("api_key", apiKey, {  // <-- Koma di sini
        path: "/",
        maxAge: 60 * 60 * 24 * 7 // expired dalam 7 hari
      })
      
      authLogin({
        apiKey,
        user: { id, name, email },
      })
      
      navigate("/dashboard#", { replace: true })
    }).catch((error) => {
      // Tambahkan error handling
      console.error("Login failed:", error);
      // Bisa tambahkan toast notification di sini
    })
  }
  
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm onLogin={handleSubmit}/>
      </div>
    </div>
  )
}