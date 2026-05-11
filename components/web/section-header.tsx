


import {LucideIcon} from 'lucide-react'



const SectionHeader = ({ title, icon : Icon, description }:{ title: string; icon: LucideIcon , description: string }) => {




  return (

    <div className="mx-4 mb-6">

      <div className="flex items-center gap-2">

      <Icon className="size-5 text-primary text-yellow-500" />

      <h2 className="text-2xl font-bold">{title}</h2>     
      

      </div>

      <p className="text-muted-foreground">{description}</p>



    </div> 




    
  )
}

export default SectionHeader
