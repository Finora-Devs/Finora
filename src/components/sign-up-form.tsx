'use client'

import { useRouter } from 'next/navigation'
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

export function SignUpForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [repeatPassword, setRepeatPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    if (password !== repeatPassword) {
      setError('Passwords do not match')
      setIsLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/protected`,
        },
      })
      if (error) throw error
      router.push('/auth/sign-up-success')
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
      <Card className="border-[#dce7e2] bg-white text-[#17324d]">
        <CardHeader>
          <CardTitle className="text-2xl text-[#123c35]">
            Sign up
          </CardTitle>

          <CardDescription className="text-[#4e7069]">
            Create a new account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSignUp}>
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

              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password" className="text-[#4e7069]">
                    Password
                  </Label>
                </div>

                <Input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="border-[#dce7e2] bg-[#f7faf8] text-[#17324d] placeholder:text-[#7185a1] focus-visible:border-[#3f8068] focus-visible:ring-[#3f8068]/25 aria-invalid:border-[#b53648] aria-invalid:ring-[#b53648]/20 dark:border-[#dce7e2] dark:bg-[#f7faf8] dark:text-[#17324d] dark:aria-invalid:ring-[#b53648]/20"
                />
              </div>

              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label
                    htmlFor="repeat-password"
                    className="text-[#4e7069]"
                  >
                    Repeat Password
                  </Label>
                </div>

                <Input
                  id="repeat-password"
                  type="password"
                  required
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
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
                {isLoading ? 'Creating an account...' : 'Sign up'}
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
    </div>
  )
}