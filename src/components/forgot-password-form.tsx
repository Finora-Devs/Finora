'use client'

import { useState } from 'react'

import { cn } from '@/lib/utils'
import { createClient } from '@/lib/client'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'

export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      // The url which will be included in the email. This URL needs to be configured in your redirect URLs in the Supabase dashboard at https://supabase.com/dashboard/project/_/auth/url-configuration
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/update-password`,
      })
      if (error) throw error
      setSuccess(true)
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className={cn('flex flex-col gap-6 text-[#17324d]', className)}
      {...props}
    >
      {success ? (
        <Card className="border-[#dce7e2] bg-white text-[#17324d]">
          <CardHeader>
            <CardTitle className="text-2xl text-[#123c35]">
              Check Your Email
            </CardTitle>

            <CardDescription className="text-[#4e7069]">
              Password reset instructions sent
            </CardDescription>
          </CardHeader>

          <CardContent>
            <p className="text-sm text-[#4e7069]">
              If you registered using your email and password, you will receive
              a password reset email.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-[#dce7e2] bg-white text-[#17324d]">
          <CardHeader>
            <CardTitle className="text-2xl text-[#123c35]">
              Reset Your Password
            </CardTitle>

            <CardDescription className="text-[#4e7069]">
              Type in your email and we&apos;ll send you a link to reset your
              password
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleForgotPassword}>
              <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                  <Label htmlFor="email" className="text-[#4e7069]">
                    Email
                  </Label>

                  <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border-[#dce7e2] bg-[#f7faf8] text-[#17324d] placeholder:text-[#7185a1] focus-visible:border-[#3f8068] focus-visible:ring-[#3f8068]/25 aria-invalid:border-[#b53648] aria-invalid:ring-[#b53648]/20 dark:border-[#dce7e2] dark:bg-[#f7faf8] dark:text-[#17324d] dark:aria-invalid:ring-[#b53648]/20"
                  />
                </div>

                {error && (
                  <p className="text-sm text-[#b53648]">{error}</p>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-[#3f8068] text-white hover:bg-[#326b56] focus-visible:border-[#3f8068] focus-visible:ring-[#3f8068]/25"
                >
                  {isLoading ? 'Sending...' : 'Send reset email'}
                </Button>
              </div>

              <div className="mt-4 text-center text-sm text-[#4e7069]">
                Already have an account?{' '}
                <Link
                  href="/auth/login"
                  className="text-[#28664f] underline underline-offset-4 hover:text-[#123c35]"
                >
                  Sign in
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}