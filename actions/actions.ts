"use server"

import { writeFile } from "fs/promises";
import { redirect } from "next/navigation";
import path from "path";




export async function UploadFile(formData : FormData){    

    


    

    const file =  formData.get("file") as File

    const bytes = await file.arrayBuffer()


    const buffer = Buffer.from(bytes)


    const filePath = path.join(process.cwd(), "/app/uploads", file.name)

     writeFile(filePath,buffer).then(()=>{
      console.log("File uploaded successfully")
     }).catch((error)=>{
      console.error("Error uploading file", error)
     })

     redirect("/")











}