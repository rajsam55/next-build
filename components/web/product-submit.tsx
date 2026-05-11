
"use client"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { addProductAction } from "@/lib/products/product-actions"
import { Loader } from "lucide-react"
import { useActionState } from "react"



const initialState = {

  success : false,
  error : {},
  message : ""


}

export async function CreateProduct({ ...props }: React.ComponentProps<typeof Card>) {

  



  const [state, isPending, formAction] = useActionState(addProductAction, initialState)


  console.log(state)
  

  return (
    <Card {...props} className = "mt-12 flex justify-center items-center space-y-12">
      <CardHeader className = "w-full max-w-2xl text-center">
        <CardTitle className = "">Create Product</CardTitle>
        
      </CardHeader>
      <CardContent className = "w-full max-w-2xl">
        <form action = {formAction}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Product Name</FieldLabel>
              <Input id="productName" type="text" placeholder="product name" required

              onChange = {()=>{}}
              
              
              
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="slug">Slug</FieldLabel>
              <Input
                
                type="text"
                placeholder="slug"
                required
                onChange = {()=>{}}
              />
              
            </Field>
            <Field>
              <FieldLabel htmlFor="tagline">Tagline</FieldLabel>

              <Input  type="text"
              placeholder = "Tagline"
              required 
              onChange = {()=>{}}
              
              />
              
            </Field>
            <Field>

            <FieldLabel htmlFor="">Description</FieldLabel>

            <Input  type="text" 
            placeholder = "Description"
            required
            onChange = {()=>{}}
                         
              
              
              />
              
            </Field>


            <Field>
              <FieldLabel htmlFor=""></FieldLabel>
               
              <Input  type="text"
               required 
              placeholder = "tags"    
              onChange = {()=>{}}                      
              
              
              />
              
            </Field>

            <Field>
              <FieldLabel htmlFor="">
                WebsiteUrl
                
              </FieldLabel>

              <Input  type="text" 
              required 
              placeholder = "WebsiteUrl"
              onChange = {()=>{}}             
              
              
              />
              
            </Field>
            <FieldGroup>
              <Field>
                          
                
                <Button type="submit">Create Product</Button>                
                
                   
                
                
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}



