"use server"

import { auth } from "@clerk/nextjs"
import { productsSchema } from "./product-validation"

type FormState = {

    success : boolean,
    errors? : Record<string, string[]>,
    message : string
}





export const addProductAction = async(prevState : FormState, formData : FormData)=>{


    console.log(formData)


    try{

        const {userId}   = await auth()

    if(!userId){

        return {

        success: false,        
        message : "must be logged in to add new product"

        }       

    }

    const rawFormdata = Object.fromEntries(formData.entries())

    const validatedData = productsSchema.parse(rawFormdata)





    }

    catch(err){

        return {

        success : false,
        errors : true,
        message : "failed to submit product"

        }

        




    }



    


}