"use client";
import { signIn, signOut } from "next-auth/react";
export function ClientSignIn() {
  return <button type="button" className="studio-button" onClick={()=>void signIn("google",{callbackUrl:"/client"})}>Continue with Google</button>;
}
export function ClientSignOut() {
  return <button type="button" className="studio-button" onClick={()=>void signOut({callbackUrl:"/login"})}>Sign out</button>;
}
