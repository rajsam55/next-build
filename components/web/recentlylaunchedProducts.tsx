import React from 'react'
import SectionHeader from './section-header';
import { CalendarIcon, RocketIcon } from 'lucide-react';

import EmptyState from './empty-state';
import ProductCard from './ProductCard';











const recentlyLaunchedProducts = [{

    id: 1,
    title : "React Fundamentals",
    description : "Nextjs and React seminar 2026",
    voteCount : 127
}]
    
    


const RecentlyLaunchedProducts = async() => {   






  return (



    <section className="mb-6 h-50vh">

    <div className="mx-4 space-y-12">   

    <div className="">

    

    <SectionHeader title="Recently Launced Products"
     description="Discover our latest products." 
     icon = {RocketIcon}
    
    />

    
    

    </div>  

    <div className="">


    {recentlyLaunchedProducts.length > 0 ? (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mx-auto">

    {recentlyLaunchedProducts.map((product: any) => (

      <div   className="border rounded-sm cursor-pointer flex flex-col w-full max-w-3xl justify-center mx-auto">

        
        

        
        <ProductCard product = {product}/>

             


      

        
        

        
        
      </div>

    ))}

    </div>


) :

(

<div className="flex flex-col mx-auto justify-center items-center ">
<EmptyState


message = "No products launched recently."
description = "Check back later for exciting new products from our community."
icon = {CalendarIcon}




/>

</div>






)
}

    

    
        


    </div>

    

    </div>  
    </section>

)    
}

export default RecentlyLaunchedProducts