'use client'

import { useRouter } from 'next/navigation'

import { createClient } from '@/lib/client'
import { Button } from '@/components/ui/button'

export function LogoutButton() {
  const router = useRouter()

  const logout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  return (
    <Button
      onClick={logout}
      className="bg-[#3f8068] text-white hover:bg-[#326b56] focus-visible:border-[#3f8068] focus-visible:ring-[#3f8068]/25"
    >
      Sign out
    </Button>
  )
}