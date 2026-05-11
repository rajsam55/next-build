"use server"

import { Button } from "@/components/ui/button"
import SectionHeader from './section-header'
import { ArrowUpRightIcon, RocketIcon, StarIcon } from 'lucide-react'

import Link from "next/link"
import ProductCard from "./ProductCard"

import { FeaturedSelectProducts } from "@/lib/products/product-select"











const FeaturedProducts = async() => {


  


  const featuredProducts = await FeaturedSelectProducts()



  return (

    <section className="mb-6">

    <div className="">   

    <div className="flex items-center justify-between mb-6 mx-4">

    

    <SectionHeader title="Featured Today"
     description="Top picks from our community this week." 
     icon = {StarIcon}
    
    />

    <Link href = "/explore" className="hidden sm:flex items-center hover:bg-primary hover:text-primary-foreground" >

    <Button className = "hidden sm:flex items-center hover:bg-primary hover:text-primary-foreground" variant="destructive"> 

    
    View All

    <ArrowUpRightIcon  className = "size-4"/>

    </Button>

    </Link>

    

    </div>  

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mx-4">


    {featuredProducts.map((product)=>(



      <div className="" key = {product.id}>

      <ProductCard   product= {product}/>





      </div>


    ))}







    
        


    </div>

    

    </div>  
    </section>
  )
}

export default FeaturedProducts