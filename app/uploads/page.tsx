"use server"

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { UploadFile } from '@/actions/actions'









const Page =  async()=> {


    
    

    
    





  return (
    <div className="flex justify-center items-center mt-20">


      <form action ={UploadFile}>
        <Input type="file" name="file" />
        <Button type="submit">Submit</Button>
      </form>
    </div>
  );
};


export default Page