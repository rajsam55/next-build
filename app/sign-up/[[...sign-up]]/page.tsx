import { SignUp } from '@clerk/nextjs'
import Link from 'next/link'
import React from 'react'

const SignUpPage = () => {







  return (

    <div className="">

    <div className="absolute top-6 left-6">
    <Link href = "/">

    Go Back   
    
    </Link>

    </div>



    <div className = "flex justify-center items-center my-18">

    <SignUp/>
        
    
    
    </div>

    </div>
  )
}

export default SignUpPage