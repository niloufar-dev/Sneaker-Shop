import ProductDetails from '@/app/feature/products/component/ProductDetails'
import { Bread } from '@/app/feature/shop/Bread'
import React, { Suspense } from 'react'
import { products } from '@/app/feature/products/data/products'
import ProductDetailsSkeleton from '@/app/feature/products/component/ProductDetailsSkeleton';

async function ProductContent({ params }) {
  const {category, id } = await params;
  const product = products.find((item) => item.slug === id);
  if (!product) notFound();
  return(
    <main  className="bg-[#f7f7f5]">
    <Bread category={category} product={id} />
     <ProductDetails product={product} />
    
    </main>
  );
}

export default function Page({ params }) {
  return (
    <Suspense fallback={<ProductDetailsSkeleton />}>
    
      <ProductContent params={params}  />
    </Suspense>
  );
}
