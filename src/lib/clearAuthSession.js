// File: src/lib/clearAuthSession.js
'use client'

import { supabase } from './supabaseClient'

/**
 * Comprehensively clears all authentication data before a new login attempt
 * This ensures no stale sessions, cookies, or storage interfere with OAuth flow
 */
export async function clearAuthSession() {
  try {
    console.log("🧹 Starting comprehensive auth session cleanup...")
    
    // 1. Sign out from Supabase (clears session and triggers cleanup)
    await supabase.auth.signOut({ scope: 'local' })
    
    // 2. Clear all cookies
    if (typeof document !== 'undefined') {
      document.cookie.split(";").forEach(cookie => {
        const eqPos = cookie.indexOf("=")
        const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim()
        
        // Clear cookie for all possible paths and domains
        document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT;`
        document.cookie = `${name}=; Path=/; Domain=${window.location.hostname}; Expires=Thu, 01 Jan 1970 00:00:00 GMT;`
        document.cookie = `${name}=; Path=/; Domain=.${window.location.hostname}; Expires=Thu, 01 Jan 1970 00:00:00 GMT;`
      })
    }
    
    // 3. Clear Supabase-related localStorage items
    if (typeof localStorage !== 'undefined') {
      const keysToRemove = []
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i)
        if (key && (key.includes('supabase') || key.includes('sb-'))) {
          keysToRemove.push(key)
        }
      }
      keysToRemove.forEach(key => localStorage.removeItem(key))
    }
    
    // 4. Clear Supabase-related sessionStorage items
    if (typeof sessionStorage !== 'undefined') {
      const keysToRemove = []
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i)
        if (key && (key.includes('supabase') || key.includes('sb-'))) {
          keysToRemove.push(key)
        }
      }
      keysToRemove.forEach(key => sessionStorage.removeItem(key))
    }
    
    console.log("✅ Auth session cleanup completed")
    
    // Small delay to ensure cleanup completes
    await new Promise(r => setTimeout(r, 100))
    
  } catch (error) {
    console.error("❌ Error during auth session cleanup:", error)
    // Continue anyway - cleanup errors shouldn't block login
  }
}


