import { createClient } from "@/lib/supabase/client"
import type { Profile, Business, BusinessMember, UserRole } from "@/types"

export async function signUp(email: string, password: string, fullName: string) {
  const supabase = createClient()
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  })
  return { data, error }
}

export async function signIn(email: string, password: string) {
  const supabase = createClient()
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export async function signOut() {
  const supabase = createClient()
  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function resetPassword(email: string) {
  const supabase = createClient()
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  return { data, error }
}

export async function updatePassword(newPassword: string) {
  const supabase = createClient()
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  })
  return { data, error }
}

export async function getCurrentUser() {
  const supabase = createClient()
  const { data: { user }, error } = await supabase.auth.getUser()
  return { user, error }
}

export async function getProfile(userId: string): Promise<Profile | null> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single()
  if (error) return null
  return data
}

export async function createBusiness(
  userId: string,
  businessData: Partial<Business>
): Promise<{ data: Business | null; error: unknown }> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("businesses")
    .insert({
      ...businessData,
      owner_id: userId,
    })
    .select()
    .single()

  if (data) {
    await supabase.from("business_members").insert({
      business_id: data.id,
      profile_id: userId,
      role: "owner" as UserRole,
      status: "active",
    })
  }

  return { data, error }
}

export async function getUserBusinesses(userId: string) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("business_members")
    .select("*, businesses(*)")
    .eq("profile_id", userId)
    .eq("status", "active")

  if (error) return { businesses: [], error }
  return { businesses: data.map((m: BusinessMember & { businesses: Business }) => m.businesses), error: null }
}

export async function updateBusiness(businessId: string, updates: Partial<Business>) {
  const supabase = createClient()
  const { data, error } = await supabase
    .from("businesses")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", businessId)
    .select()
    .single()
  return { data, error }
}
