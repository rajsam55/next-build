import { SignIn } from '@clerk/nextjs'
import  Link  from "next/link"
import React from 'react'









const SignInPage = () => {







  return (


    <div className = "">

    <div className="absolute top-6 left-6">

    <Link href = "/">

    Go Back   
    
    </Link>

    </div>



    <div className = "flex justify-center items-center mt-10 ">

    <SignIn/>
        
    
    
    </div>
        
        
        
    
    </div>
  )
}

export default SignInPage