import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";


const formatPrice = (value) => `$${value.toFixed(2)}`;


const curve = {
  background:
    "radial-gradient(circle at bottom left, transparent 16px, white 16.5px)",
};

export default function ProductCard({ product }) {
  const color =
    product.colors.find((c) => c.id === product.defaultColor) ??
    product.colors[0];
  const image = color.images[0];
 

  return (
    <Link href={`/shop/${product.category}/${product.slug}`}>
    <Card className="gap-0 rounded-[25px]! overflow-hidden border border-neutral-200 bg-white p-1.5 shadow-none ring-0 ">
      <div className="relative aspect-square rounded-[1.25rem] bg-[#ecede9]">
        
        <div className="absolute bottom-[22%] left-1/2 h-3 w-1/2 -translate-x-1/2 rounded-full bg-black/20 blur-md" />

        <Image
          src={image.url}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-6 mix-blend-multiply"
        />

        { product.badge && (
    <Badge className="absolute left-4 top-4 gap-2 bg-white/80 px-3 py-2.5 text-sm text-neutral-900 rounded-[20px]!">
      <span className="size-1.5 bg-orange-600 text-[12px]" />
      {product.badge}
    </Badge>
  )}

        <div className="absolute right-0 top-0 flex items-center gap-2 rounded-bl-2xl bg-white pb-3 pl-5 pr-3 pt-2 ">
          <span className="absolute -left-4 top-0 size-4" style={curve} />
          <span className="absolute right-0 top-full size-4" style={curve} />

          
          <span className={`text-lg font-semibold`}>
            {formatPrice(product.price)}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-5">
        <div>
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className="text-sm capitalize text-neutral-400">{product.category}</p>
        </div>

        <span
          
          className="flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-sm font-semibold text-white"
        >
          <ShoppingBag className="size-4" />
          Shop
        </span>
      </div>
    </Card>
    </Link>
  );
}