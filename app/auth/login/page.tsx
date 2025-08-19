"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { AuthForm } from "@/components/auth-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()

  const handleLogin = async (data: { email: string; password: string }) => {
    // Mock login logic - replace with actual authentication
    console.log("Login attempt:", data)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // For demo purposes, always succeed
    // In real app, handle actual authentication here
    if (data.email && data.password) {
      // Redirect to dashboard after successful login
      router.push("/dashboard")
    } else {
      throw new Error("Invalid credentials")
    }
  }

  const handleGoogleAuth = async () => {
    // Mock Google OAuth logic - replace with actual implementation
    console.log("Google OAuth attempt")
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // For demo purposes, always succeed
    // In real app, implement actual Google OAuth here
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Back to home button */}
        <div className="text-center">
          <Button
            variant="ghost"
            onClick={() => router.push("/")}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>

        {/* Auth Form */}
        <AuthForm
          mode="login"
          onSubmit={handleLogin}
          onGoogleAuth={handleGoogleAuth}
        />

        {/* Register link */}
        <div className="text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <Link
              href="/auth/register"
              className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300"
            >
              Sign up here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
