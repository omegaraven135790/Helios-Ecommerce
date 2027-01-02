import React from 'react'
import SignInForm from '@/components/auth/sign-in-form';
import Navbar from '@/components/ui/navbar';
function login() {
  return (
    <main>
        <Navbar />
        <SignInForm/>
    </main>
  )
}

export default login
