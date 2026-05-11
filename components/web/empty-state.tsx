
import { LucideIcon } from 'lucide-react'











const EmptyState = ({icon : Icon, message, description} : {icon: LucideIcon, message : string, description : string}) =>   {







  return (
    <div className = "flex flex-col gap-4 items-center">

    <Icon className = "size-8" />
    <p className="">{message}</p>
    <p className="">{description}</p>

    
        
        




</div>
  )
}

export default EmptyState