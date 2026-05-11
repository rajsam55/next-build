import { Badge,  } from '../ui/badge'
import { Card, CardFooter, CardHeader, CardTitle } from '../ui/card';
import Link from "next/link"
import { ProductType } from '@/types';
import { StarIcon } from 'lucide-react';










const ProductCard = ({product}:{ product: ProductType }) => {







  return (

  <Link href = {`/products/${product.id}`} className="">


<Card className="group card-hover hover:bg-primary-foreground/10 border-solid border-gray-700 min-h-[200px] ">
<CardHeader className = "mx-8">

<div className="flex gap-2">
<CardTitle className="font-bold text-xl">{product.name}</CardTitle>
{product.voteCount>100 && <Badge className = " gap-1 bg-primary text-primary-foreground">
  Featured

<StarIcon className = "size-3 fill-current"/>


</Badge> }


</div>



<div className="flex justify-between items-center mt-2">
<p className="text-muted-foreground">{product.description}</p>
<p className="">{product.voteCount}</p>


</div>

</CardHeader>

<CardFooter className = "">

  <div className="flex items-center gap-2 mx-4">

{product.tags?.map((tag) =>(

  <Badge variant= "secondary" className = "bg-primary text-primary-foreground" key={tag}>
    {tag}
  </Badge>
))}

</div>





</CardFooter>       
        
</Card>

</Link>


  )
}

export default ProductCard