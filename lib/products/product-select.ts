import { db } from "@/db";
import { products } from "@/db/schema";




export async function FeaturedSelectProducts (){

   const productsData = db.select().from(products)

   return productsData



}