"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { FiEye, FiEyeOff } from "react-icons/fi"
import { FcGoogle } from "react-icons/fc"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"
import ImageFileInput from "@/components/image-file-input"
import { uploadImage } from "@/lib/upload-image"

export default function SignUpPage() {
  const router = useRouter()

  const [role, setRole] = useState<"vendor" | "customer">("customer")
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isGoogleSubmitting, setIsGoogleSubmitting] = useState(false)

  async function handleGoogleSignIn() {
    setErrorMessage("")
    setIsGoogleSubmitting(true)

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      })

      if (error) {
        setErrorMessage(error.message || "Unable to sign in with Google.")
      }
    } catch {
      setErrorMessage("Something went wrong with Google sign-in.")
    } finally {
      setIsGoogleSubmitting(false)
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage("")

    const formData = new FormData(event.currentTarget)
    const fullName = String(formData.get("fullName") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    

    if (
      password.length < 6 ||
      !/[A-Z]/.test(password) ||
      !/[a-z]/.test(password)
    ) {
      setErrorMessage(
        "Password must be at least 6 characters and include uppercase and lowercase letters."
      )
      return
    }

    try {
      setIsSubmitting(true)
      const { error } = await authClient.signUp.email({
        name: fullName,
        email,
        password,
        accountType: role,
        isBlocked: false,
      })

      if (error) {
        setErrorMessage(error.message || "Unable to create your account.")
        return
      }

      if (imageFile) {
        const imageUrl = await uploadImage(imageFile)
        const profileResult = await authClient.updateUser({ image: imageUrl })

        if (profileResult.error) {
          setErrorMessage("Your account was created, but the profile image could not be saved.")
          return
        }
      }

      router.push("/")
      router.refresh()
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#FAF8F2] px-4 py-8 font-serif sm:py-12">
      <div className="mx-auto w-full max-w-[520px] rounded-[24px] border border-[#E5DED2] bg-white px-6 py-8 shadow-[0_20px_60px_rgba(18,61,48,0.08)] sm:px-10 sm:py-10">
        <h1 className="text-center text-4xl font-bold text-[#123D30]">
          Create Account
        </h1>

        <p className="mt-3 text-center text-[15px] text-[#6F8778]">
          Join Weddora and plan your perfect celebration.
        </p>

        <div className="mt-7">
          <span className="mb-2 block text-sm font-bold text-[#123D30]">
            I am joining as
          </span>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              aria-pressed={role === "customer"}
              onClick={() => setRole("customer")}
              className={`rounded-xl border-2 px-4 py-3.5 text-[15px] font-bold transition-colors focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:outline-none ${
                role === "customer"
                  ? "border-[#123D30] bg-[#123D30] text-white"
                  : "border-[#E5DED2] bg-[#FAF8F2] text-[#123D30] hover:border-[#123D30]"
              }`}
            >
              Customer
            </button>

            <button
              type="button"
              aria-pressed={role === "vendor"}
              onClick={() => setRole("vendor")}
              className={`rounded-xl border-2 px-4 py-3.5 text-[15px] font-bold transition-colors focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:outline-none ${
                role === "vendor"
                  ? "border-[#123D30] bg-[#123D30] text-white"
                  : "border-[#E5DED2] bg-[#FAF8F2] text-[#123D30] hover:border-[#123D30]"
              }`}
            >
              Vendor
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <input type="hidden" name="role" value={role} />

          <div>
            <label
              htmlFor="profileImage"
              className="mb-2 block text-sm font-bold text-[#123D30]"
            >
              Profile Image (optional)
            </label>
            <ImageFileInput id="profileImage" onChange={setImageFile} />
          </div>

          <div>
            <label
              htmlFor="fullName"
              className="mb-2 block text-sm font-bold text-[#123D30]"
            >
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Enter your full name"
              required
              className="min-h-14 w-full rounded-2xl border border-[#E5DED2] bg-[#FAF8F2] px-5 text-[15px] text-[#302D29] transition outline-none placeholder:text-[#A9A29A] focus:border-[#123D30] focus:bg-white focus:ring-2 focus:ring-[#123D30]/10"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-bold text-[#123D30]"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter your email"
              required
              className="min-h-14 w-full rounded-2xl border border-[#E5DED2] bg-[#FAF8F2] px-5 text-[15px] text-[#302D29] transition outline-none placeholder:text-[#A9A29A] focus:border-[#123D30] focus:bg-white focus:ring-2 focus:ring-[#123D30]/10"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-bold text-[#123D30]"
            >
              Password
            </label>

            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Create a password"
                required
                className="min-h-14 w-full rounded-2xl border border-[#E5DED2] bg-[#FAF8F2] px-5 pr-12 text-[15px] text-[#302D29] outline-none placeholder:text-[#A9A29A] focus:border-[#123D30] focus:bg-white focus:ring-2 focus:ring-[#123D30]/10"
              />

              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-[#6F8778] hover:text-[#123D30]"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          {errorMessage && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isGoogleSubmitting}
            className="min-h-14 w-full rounded-2xl bg-[#123D30] px-4 text-lg font-bold text-white shadow-md transition-colors hover:bg-[#1C5140] focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {isSubmitting ? "Creating account..." : "Create Account"}
          </button>
        </form>

        <div className="my-6 flex items-center gap-4">
          <span className="h-px flex-1 bg-[#E5DED2]" />
          <span className="text-xs tracking-wider text-[#A9A29A]">
            OR SIGN UP WITH
          </span>
          <span className="h-px flex-1 bg-[#E5DED2]" />
        </div>

        <button
          type="button"
          disabled={isGoogleSubmitting || isSubmitting}
          className="flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl border border-[#E5DED2] bg-white px-4 text-[17px] font-bold text-[#302D29] transition-colors hover:bg-[#FAF8F2] focus-visible:ring-2 focus-visible:ring-[#C6A15B] focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60"
          onClick={handleGoogleSignIn}
        >
          <FcGoogle aria-hidden="true" className="h-5 w-5" />
          {isGoogleSubmitting
            ? "Connecting to Google..."
            : "Continue with Google"}
        </button>

        <p className="mt-7 text-center text-[15px] text-[#6F8778]">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-bold text-[#123D30] hover:text-[#1C5140]"
          >
            Login Now
          </Link>
        </p>
      </div>

      <p className="mt-6 text-center text-sm text-[#6F8778]">
        Welcome to your forever celebration partner.
      </p>
    </main>
  )
}
