"use client"

import * as React from "react"
import { CreditCardIcon, Search, SettingsIcon, UserIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { products } from "../products/data/products"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command"
import { useRouter } from "next/navigation";
import Image from "next/image"

export function SearchDialog() {
  const [open, setOpen] = React.useState(false)
  const [search,setSearch]=React.useState('')
  const best=products.filter((item)=>{
    return item.badge =='Best seller'
  })
  const searchresult=products.filter((item)=>{
    return item.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
  })
  console.log(best);
  
  const router=useRouter()
  function go(href) {
    setOpen(false);
    router.push(href);
  }
  return (
    <div className="flex flex-col gap-4">
      <Button onClick={() => setOpen(true)} variant="outline"   size="icon"
        className="size-10 rounded-full border-gray-400 flex justify-center items-center">
         <Search className="size-4.5" />
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} className='shadow-2xl bg-[#ecede9] py-5 px-2 '>
        <Command  shouldFilter={false}>
         <CommandInput
            placeholder="Search your favorite sneakers..."
            value={search}
            onValueChange={setSearch}
            className="h-14 text-base border-none! p-3!"
            />
          <CommandList className="min-h-0 max-h-none flex-1 overflow-y-auto overscroll-contain p-3">
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup
             heading={search ? "Search Results" : "Best Sellers"}
          className="**:[[cmdk-group-heading]]:px-3 **:[[cmdk-group-heading]]:py-3 **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-semibold **:[[cmdk-group-heading]]:uppercase **:[[cmdk-group-heading]]:tracking-widest"
>
                {(search ? searchresult:best).map((item)=>{
                    return(
                        <CommandItem
                  key={item.slug}
                  value={item.name}
                  keywords={[item.category]}
                  onSelect={() => go(`/shop/${item.category}/${item.slug}`)}
                  className=" group gap-5 rounded-2xl px-4 py-3 my-1 cursor-pointer transition-all duration-300 data-[selected=true]:bg-white data-[selected=true]:shadow-md data-[selected=true]:scale-[1.01]"
                >
                  <div className="
  relative
  size-20
  shrink-0
  overflow-hidden
  rounded-xl
  bg-white
  transition-all
  duration-300
  group-hover:shadow-md
  group-hover:scale-105
">
  <Image
    src={item.colors[0].images[0].url}
    alt={item.name}
    fill
    sizes="80px"
    className="
      object-contain p-2 transition-transform duration-500 group-hover:scale-110
    "/>
</div>

                  <div className="flex-1 flex flex-col justify-center gap-1">
  <p className="
    text-sm
    font-semibold
    text-neutral-900
    transition-colors
    duration-300
    group-hover:text-neutral-500
  ">
    {item.name}
  </p>

  <p className="text-xs capitalize text-neutral-500 transition-colors group-hover:text-neutral-800
  ">
    {item.category}
  </p>
</div>

                  <span className="text-sm font-semibold text-neutral-900 transition-all duration-300 group-hover:-translate-x-0.75">
  ${item.price.toFixed(2)}
</span>
                </CommandItem>
                    )
                })}
              
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </div>
  )
}
