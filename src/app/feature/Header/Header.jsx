"use client"
import { Button, buttonVariants } from '@/components/ui/button'
import { SheetContent, SheetHeader, SheetTitle, SheetTrigger ,Sheet, SheetClose} from '@/components/ui/sheet'
import { LucideShoppingBag, LucideShoppingBasket,  Menu,  ShoppingBag, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { useCartStore } from '../cart/useCartStore'
import { Badge } from '@/components/ui/badge'
import { SearchDialog } from '../search/SearchDialog'


export default function Header() {
    const [open,setOpen]=useState(false)
    const openCart = useCartStore((state) => state.openCart);
    const count = useCartStore((s) => s.items.length);
  return (
    <header className='bg-transparent! fixed top-0 text-[#323232] py-3 px-4 lg:py-4 lg:px-12 flex justify-between items-center border-b border-b-gray-300 relative z-50'>
        <nav className=' flex-1 hidden lg:flex'>
            <ul className='flex gap-5 *:text-[15px] *:hover:underline *:underline-offset-8'>
                <li><Link href='/shop'>Shoes</Link></li>
                <li><Link href='/shop/running'>Running</Link></li>
                <li><Link href='/shop/trail'>Trail</Link></li>
                <li><Link href='/shop/kids'>Kids</Link></li>
                <li><Link href='/factory'>Our factories</Link></li>
            </ul>
        </nav>
        <Link href='' className="text-2xl text-bold-800 font-extrabold flex items-center flex-1 lg:justify-center">amble
            <div className="w-2 h-2 bg-orange-600 rounded-[3px] ml-0.5"></div>
        </Link>

        <div className='flex items-center gap-3.5 flex-1 justify-end '>
            <Link className='text-[15px] hidden lg:flex hover:underline underline-offset-8' href=''>Help</Link>
            
             <SearchDialog />

            <div className="relative">
  <Button
    onClick={() => openCart()}
    variant="outline"
    size="icon"
    className="size-10 rounded-full border-gray-400 flex justify-center items-center"
  >
    <Image src="/bag.svg" width={20} height={20} alt="shop bag" />
  </Button>

  <Badge className={`absolute -top-2 -right-2 size-5 rounded-full p-0 flex items-center justify-center text-[12px] ${count==0 ? 'bg-none':' bg-[#f0482b]'}  text-white`}>
    {count===0?'':count}
  </Badge>
</div>
            <Sheet open={open} onOpenChange={setOpen} className=''>
  <SheetTrigger asChild>
  <button className="lg:hidden relative size-10 flex items-center justify-center">
    <Menu
      className={`absolute transition-all duration-400  ${
        open ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
      }`}
      size={26}
    />

    <X
      className={`absolute transition-all duration-300 ${
        open ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
      }`}
      size={26}
    />
  </button>
</SheetTrigger>

  <SheetContent
   showCloseButton={false}
    side="right"
    className=" top-16.5!  !w-screen !max-w-none bg-[#d6d6d1]"
  >
    <nav className="flex flex-col *:px-5 *:py-6 text-4xl *:border-b *:border-gray-400 ">
      <SheetClose asChild>
        <Link href="/shop">Shoes</Link>
      </SheetClose>

      <SheetClose asChild>
        <Link href="/shop/running">Running</Link>
      </SheetClose>

      <SheetClose asChild>
        <Link href="/shop/trail">Trail</Link>
      </SheetClose>

      <SheetClose asChild>
        <Link href="/shop/kids">Kids</Link>
      </SheetClose>

      
      <SheetClose asChild>
        <Link href="/factory">Our factories</Link>
      </SheetClose>
    </nav>
  </SheetContent>
</Sheet>
        </div>

    </header>
  )
}

