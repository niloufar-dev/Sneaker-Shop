"use client"
import Image from "next/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import MadeToWear from "./MadeToWear";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { useCartStore } from "../../cart/useCartStore";
import { Bread } from "../../shop/Bread";
import Reveal from "../../motion/Reveal";



export default function ProductDetails({product}) {
const [api,setApi]=useState()
const [current,setCurrent]=useState(0)
const [count, setCount] = useState(0)
const [colorId,setColorId]=useState(product.defaultColor)
const [size,setSize]=useState(null)
///////////////////////////////
const addItem = useCartStore((state) => state.addItem);
const openCart = useCartStore((state) => state.openCart);
// console.log(addItem);


const color =
    product.colors.find((val) => val.id === colorId) ??
    product.colors[0];

  useEffect(()=>{
    if (!api) {
      return
    }
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap() + 1)

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1)
    })
  },[api])
  return (
  <>

    <main className="grid gap-3 bg-[#f7f7f5] p-4 lg:grid-cols-[80px_1fr_460px] lg:gap-x-2.5 lg:px-8 pt-5">
      
    <div className="order-2 flex gap-2.5 overflow-x-auto lg:order-none lg:flex-col lg:overflow-visible">
   <Reveal y={20} className="order-2 flex gap-2.5 overflow-x-auto lg:order-none lg:flex-col lg:overflow-visible">
    {color.images.map((item, index) => (
    <button
      key={item.url}
      type="button"
      onClick={() => api?.scrollTo(index)}
      aria-label={item.alt}
      className={`relative size-[80px] shrink-0 overflow-hidden rounded-[15px] border-2 bg-[#ecede9] ${
        index + 1 === current ? "border-black" : "border-transparent"
      }`}
    >
      <Image
        src={item.url}
        alt={item.alt}
        fill
        sizes="80px"
        className={item.view === "on-foot" ? "object-cover" : "object-contain p-1"}
      />
    </button>
  ))}
   </Reveal>
</div>

    
    <Reveal y={30} delay={0.15} className="order-1 lg:order-none">
  <div
    key={colorId}
    initial={{ opacity: 0, scale: 0.97 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    <Carousel setApi={setApi} opts={{ loop: true }}>
  <CarouselContent>
    {color.images.map((item, index) => (
      <CarouselItem key={item.url}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-[#ecede9] lg:aspect-auto lg:h-[600px]">
          <Image
            src={item.url}
            alt={item.alt}
            fill
            priority={index === 0}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className={item.view === "on-foot" ? "object-cover" : "object-contain p-6 lg:p-10"}
          />
        </div>
      </CarouselItem>
    ))}
  </CarouselContent>

    <Reveal key={color.name} y={8} className="absolute left-4 top-4">
        <span className="rounded-full bg-white px-3 py-1.5 text-xs">{color.name}</span>
      </Reveal>
  
  <div className="absolute bottom-0 right-0 mx-2 mb-3 flex items-center rounded-full bg-white p-1.5">
    <button
      type="button"
      aria-label="Previous image"
      onClick={() => api?.scrollPrev()}
      className="flex size-8 items-center justify-center rounded-full text-lg hover:bg-neutral-100"
    >
      ‹
    </button>
    <span className="px-3 text-xs">
      {current} <span className="text-neutral-400">/ {count}</span>
    </span>
    <button
      type="button"
      aria-label="Next image"
      onClick={() => api?.scrollNext()}
      className="flex size-8 items-center justify-center rounded-full text-lg hover:bg-neutral-100"
    >
      ›
    </button>
  </div>
</Carousel>
 </div>
      </Reveal>


      
      <section className="order-3 flex flex-col lg:order-none lg:pl-7">
        
         <Reveal y={30} delay={0.1}>
            {product.Badge ? <>
          <Badge className="mb-2 h-6 w-fit gap-1.5 rounded-full bg-white px-2.5 text-[11px] font-normal text-neutral-900 shadow-none">
          <span className="size-1.5 bg-[#f0492a]" />
          </Badge>
          </>:''}
        

        <div className="flex items-start justify-between gap-4">
          <h1 className="text-[40px] font-extrabold uppercase leading-none tracking-tight">{product.name}</h1>
          <p className="text-2xl font-semibold">{'$'+product.price+'.00'}</p>
        </div>
         </Reveal>

      
         <Reveal y={30} delay={0.2}>
          <div className="mt-4 flex gap-2">
          {product.tags.map((item)=>{
            return(
        <Badge key={item} variant="outline" className="h-7 rounded-full bg-white px-3 text-[11px] font-normal  shadow-2xl border border-gray-300">{item}</Badge>
            )
          })}
          
          
        </div>

        <p className="mt-5 max-w-sm border-b border-b-gray-300  pb-5 text-[13px] leading-5 text-neutral-700">
        {product.description}
        </p>
         </Reveal>

      
         <Reveal y={30} delay={0.3}>
          <div className="mt-5">
          <p className="mb-2 text-[11px] text-neutral-500">Colour</p>
          <div className="flex gap-3">
          
            {product.colors.map((item , index)=>{
              return(
                <button onClick={()=>{
                  setColorId(item.id)}} key={index+1}
              type="button"
              aria-label={item.name}
              style={{ background: item.hex }}
              className={`size-7 rounded-full ${colorId===item.id?'ring':''}  ring-offset-2 ring-offset-[#f7f7f5]`}
            />
              )
            })}
            
          
          </div>
        </div>
         </Reveal>

      
         <Reveal y={30} delay={0.4}>
          <div className="mt-5">
          <p className="mb-2 text-[11px] text-neutral-500">Size</p>
          <div className="flex flex-wrap gap-2">
            
            {product.sizes.map((item,index)=>{
                return(
                    <button onClick={()=>{
                      setSize(item)
                    }} key={index+1} type="button" className={`${size==item?'border-black border':'border border-gray-300'} size-[38px] rounded-full  bg-white text-[11px] hover:border-black`}>{item}</button>
                )
            })}
          </div>
        </div>
          <button
        disabled={size === null}
        onClick={()=>{
          addItem({
        slug: product.slug,
        name: product.name,
        price: product.price,
        colorId: color.id,
        colorName: color.name,
        image: color.images[0].url,
        size,
        })
        openCart()
        }
      }
          type="button"
        
          className={`mt-5 h-12 w-full rounded-full text-sm border border-gray-300 ${size && colorId ?'bg-[#f0482b] text-white':'bg-transparent'}`}
        >
          {size  ?'Add to bag':'Choose a colour and size'}
        </button>


         </Reveal>
        
      
      
         <Reveal y={30} delay={0.5}>
          <ul className="mt-4 rounded-2xl  bg-white px-4 text-xs text-neutral-600">
          <li className="flex items-center gap-3 border-b border-b-gray-300 py-3">
            <span className="size-1.5 shrink-0 bg-[#f0492a]" />
            Ships today when you order by 1 pm PT
          </li>
          <li className="flex items-center gap-3 border-b border-b-gray-300  py-3">
            <span className="size-1.5 shrink-0 bg-[#f0492a]" />
            Free shipping over $75, otherwise $6
          </li>
          <li className="flex items-center gap-3 py-3">
            <span className="size-1.5 shrink-0 bg-[#f0492a]" />
            60-day returns, worn or not, free size swaps
          </li>
        </ul>

        
        <Accordion className="mt-4 border-y border-gray-300 ">
          <AccordionItem value="shipping" className="border-b-0">
            <AccordionTrigger className="py-4 text-[13px] font-normal hover:no-underline">
              Shipping and returns
            </AccordionTrigger>
            <AccordionContent className="text-[13px] text-neutral-600">
              Orders placed before 1 pm PT leave Portland the same day and arrive in 2 to 5 working days. Return any pair within 60 days, worn or not, for a refund or a new size. How returns work
            </AccordionContent>
          </AccordionItem>
        </Accordion>
         </Reveal>
      </section>
    
    </main>
              <Reveal y={50}>
                <MadeToWear product={product} />
              </Reveal>

  </>

  );
}