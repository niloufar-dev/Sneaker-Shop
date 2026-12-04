import Link from "next/link";
import { categories } from "./categories";


export default function CategoryTabs({active}) {

  return (
    
      <nav className="flex gap-8 overflow-x-auto whitespace-nowrap text-neutral-600">
            <Link  href="/shop" className={`border-b-2  py-4 hover:text-black ${active=='All' ? 'border-black':'border-transparent'} `}>All</Link>
            {categories.map((item)=>{
            return(
                <Link  className={`border-b-2  py-4 hover:text-black ${active==item.value ? 'border-black':'border-transparent'} `} key={item.value} href={`/shop/${item.value}`}>{item.label}</Link>
            )
          })}
            
          </nav>
    
  )
}
