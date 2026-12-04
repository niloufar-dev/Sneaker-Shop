import React from 'react'
import { products } from '@/app/feature/products/data/products'

import { Bread } from '@/app/feature/shop/Bread';
import ShopListing from '@/app/feature/shop/ShopListing';
import Reveal from '@/app/feature/motion/Reveal';


export default  function ShopPage({category,desc}) {
    
    
    let filtered=category ? products.filter((item)=> item.category.toLowerCase()===category) : products
    
  return (
    <main>
      <section className="bg-linear-to-b from-[#ecede9] to-[#f7f7f5] px-4 pb-12 pt-16 lg:px-6 lg:pt-12">
        
<Bread category={category} bg={''}/>

        <Reveal y={30}>
          <h1 className="mt-3 text-[clamp(3rem,7vw,6rem)] font-extrabold uppercase leading-none tracking-tight">
            { category ? category :'All'} <span className="text-[#a3a7aa]">Shoes</span>
          </h1>
        </Reveal>

        <Reveal y={30} delay={0.1}>
          <p className="mt-6 max-w-xl text-base text-neutral-700 md:text-lg">
           {category?desc:' Sneakers, runners, trail shoes, sandals and boots, all made in our two family factories in Elche.'}
          </p>
        </Reveal>
      </section>

  
  <ShopListing products={filtered} category={category}/>

    </main>
  );
}