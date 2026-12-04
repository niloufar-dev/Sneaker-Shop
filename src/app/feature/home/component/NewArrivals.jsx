import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductCard from "../../products/component/ProductCard";
import { products } from "../../products/data/products";
import Reveal from "../../motion/Reveal";

export default function NewArrivals() {

  const newOnes = products.filter((p) => p.badge === "New");

  return (
    <>
      <Reveal className="flex w-full flex-col items-center">
        <h2 className="text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold">
          <span className="text-[#a3a7aa]">NEW</span> ARRIVALS
        </h2>
        <p className="px-3 text-center text-[clamp(0.85rem,2vw,1rem)] text-[#696b6e]">
          The new colours for autumn, made in Elche and in stock now.
        </p>
      </Reveal>

      <section className="mx-auto w-full px-4 py-12 md:py-20 lg:px-8">
        <Reveal delay={0.15}>
          <Carousel opts={{ align: "start" }} className="w-full">
            <CarouselContent>
              {newOnes.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="basis-[80%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4"
                >
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="mt-8 flex justify-center gap-3">
              <CarouselPrevious className="static size-12 translate-y-0 hover:bg-background hover:text-foreground" />
              <CarouselNext className="static size-12 translate-y-0 bg-black text-white hover:bg-black hover:text-white" />
            </div>
          </Carousel>
        </Reveal>
      </section>
    </>
  );
}