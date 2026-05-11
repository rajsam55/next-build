import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Outfit } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Footer from "@/components/web/footer";

import Header from "@/components/web/header";
import { ClerkProvider } from "@clerk/nextjs";

const outfit = Outfit({ subsets: ["latin"] });




export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (


    
    <ClerkProvider>
    <html

    
      lang="en"
    
      
    >

      

  
    
      <body className={`${outfit.className} antialiased`}>

      
        
        
        {children}



      <Footer/>

      
      </body>

    </html>
    </ClerkProvider>

    
  );
}
