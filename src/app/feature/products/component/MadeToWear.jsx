import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";

export default function MadeToWear({product}) {
  return (
    <section className="bg-[#f7f7f5] px-4 pb-16 pt-12 lg:px-9">
      <div className="grid overflow-hidden rounded-[28px] border bg-white p-2 lg:grid-cols-2 border-none">
        
        <div className="px-4 py-8 lg:px-12 lg:py-10">
          <h2 className="text-[clamp(2.5rem,5vw,4rem)] font-extrabold uppercase leading-none tracking-tight">
            Made <span className="text-[#a3a7aa]">to wear</span>
          </h2>

        
          <div className="mt-8 grid grid-cols-3 gap-4 lg:gap-6">
            <div className="border-t border-t-gray-300 pt-3">
              <p className="text-2xl lg:text-3xl tracking-tight">Rocker</p>
              <p className="mt-1 text-xs text-neutral-500">foam sole</p>
            </div>
            <div className="border-t  border-t-gray-300 pt-3">
              <p className="text-2xl lg:text-3xl tracking-tight">8 mm</p>
              <p className="mt-1 text-xs text-neutral-500">drop</p>
            </div>
            <div className="border-t  border-t-gray-300 pt-3">
              <p className="text-2xl lg:text-3xl tracking-tight">800 km</p>
              <p className="mt-1 text-xs text-neutral-500">outsole life</p>
            </div>
          </div>

          
          <dl className="mt-8 text-sm">
            <div className="grid grid-cols-[80px_1fr] gap-4  py-3.5 sm:grid-cols-[100px_1fr]">
              <dt className="text-neutral-500">Fit</dt>
              <dd>{product.fit}</dd>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-4 border-t  border-t-gray-300 py-3.5 sm:grid-cols-[100px_1fr]">
              <dt className="text-neutral-500">Care</dt>
              <dd>{product.care}</dd>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-4 border-t  border-t-gray-300 py-3.5 sm:grid-cols-[100px_1fr]">
              <dt className="text-neutral-500">Materials</dt>
              <dd className="space-y-1">
            
                {product.materials.map((item,index)=>{
                    return(
                        <p key={index+1}>{item}</p>
                    )
                })}
                
                
              </dd>
            </div>
            <div className="grid grid-cols-[80px_1fr] gap-4 border-y  border-gray-300 py-3.5 sm:grid-cols-[100px_1fr]">
              <dt className="text-neutral-500">Made in</dt>
              <dd>{product.madeIn}</dd>
            </div>
          </dl>

          <Link
            href="/factories"
            className={buttonVariants({
            variant: "outline",
            className: "mt-8 h-12 rounded-full bg-white px-6 text-sm font-normal hover:bg-black hover:text-white",
             })}
            >
             How it is made
            </Link>
        </div>

    
        <div className="relative min-h-[320px] overflow-hidden rounded-[22px] lg:min-h-[620px]">
          <Image
            src="/fac.avif"
            alt="Shoemaker lasting a shoe in Elche"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <Badge className="absolute left-4 top-4 h-auto bg-white/80 px-3 py-1.5 text-xs font-normal text-neutral-900 shadow-none">
            Made in Elche, Spain
          </Badge>
        </div>
      </div>
    </section>
  );
}