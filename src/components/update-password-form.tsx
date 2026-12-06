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

export function UpdatePasswordForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.updateUser({ password })
      if (error) throw error

      // Update this route to redirect to an authenticated route. The user already has an active session.
      router.push('/protected')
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
            Reset Your Password
          </CardTitle>

          <CardDescription className="text-[#4e7069]">
            Please enter your new password below.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleForgotPassword}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="password" className="text-[#4e7069]">
                  New password
                </Label>

                <Input
                  id="password"
                  type="password"
                  placeholder="New password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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
                {isLoading ? 'Saving...' : 'Save new password'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}