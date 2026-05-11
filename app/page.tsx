

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import FeaturedProducts from "@/components/web/featuredProducts";
import RecentlyLaunchedProducts from "@/components/web/recentlylaunchedProducts";
import Header from "@/components/web/header";



export default  function Home() {




  return (

    <>

    <Header/>
    
    

    <div className="text-center mt-10">

      

    <Badge  className="p-4 bg-gray-500">

    Join Thousands of creators sharing their work 

    </Badge>
    </div>

    
    <div className="flex flex-col justify-center items-center gap-10 mt-8">

    <h1>

    Share what you've built, discover what's launched


    </h1>

    <p className="">

    A community platform to share and discover new products, projects, and ideas. Join the conversation and connect with like-minded creators and innovators.



    </p>

    <div className="flex gap-4">

    

    <Button variant = "destructive">Share Your Project</Button>

    <Button variant = "default" className = "bg-gray-500">Explore Project</Button>

    </div>

    

    <div className="">

    <FeaturedProducts/>

    <RecentlyLaunchedProducts/>

    </div>

    </div>

    </>

    

    

    
    
  
    
  );
}


