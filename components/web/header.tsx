"use server"

import Link from 'next/link'
import { Button } from '../ui/button'
import {Show, SignInButton, SignUpButton, UserButton}  from "@clerk/nextjs"

import { SparkleIcon, UserIcon, } from 'lucide-react'














 

  

const Header = async() => { 
  

  
  




  

  
  
  

 

  return (


    <div className = "sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 py-4">

        <div className="flex items-center justify-between mx-6 mt-6 px-2">

        <div className="">

       <Link href= "/"><Button className="text-base px-8 shadow-lg">BuildThis</Button></Link> 

        </div>

        <div className="flex gap-2">

        <Button className = "text-base px-8  shadow-lg">Home</Button>
        <Button className = "text-base px-8 shadow-lg">Explore</Button>
        </div>

        <div className="flex gap-2">


        
        <Show when = "signed-in">

          <UserButton/>


        <Link href = "/submit"><Button >

        <SparkleIcon/>

          Submit

        </Button>

        
       </Link>  

       </Show>

       

       <Show when= "signed-out" >        

        
        

        <div className="flex gap-4">


        <SignInButton >

        <Button>SignIn</Button>


        </SignInButton>

        <SignUpButton>

          <Button variant = "default">SignUp</Button>

        </SignUpButton>

        </div>


        

        
        
        
        </Show>
        

           
        

          
        
      
        
        </div>

        </div>   
        
        
   </div>
  )
}

export default Header



