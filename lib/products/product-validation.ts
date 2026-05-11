import z from "zod";





export const productsSchema =  z.object({

    name : z.string().min(3 ,{message : "characters must be at least 3 letters"}).max(20),

    slug : z.string,

    tagline  : z.string,

    description : z.string,

    websiteUrl : z.string,

    createdAt : z.date,

    createdBAt :  z.string,
    
    tags : z.array,

    voteCount : z.string,

    submittedBy : z.string

    














})