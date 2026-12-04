import React, { Suspense } from 'react'
import ShopPage from '../page';
import { categories } from '@/app/feature/shop/categories';


async function ProductCategory({ params }) {
  const { category } = await params
  const filtercate=categories.filter((item)=>{
    return  item.value===category
  })
  return <ShopPage category={category} desc={filtercate[0].desc} />;
}
export default async function page({params}) {
return (
    
        <Suspense fallback={<h3>isloading</h3>}>
          <ProductCategory params={params} />
        </Suspense>
    
  )
}
