import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function Bread({category,product,bg}) {
  return (
  <div className="p-2 md:p-6 font-light text-gray-800">
      <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/shop">shop</BreadcrumbLink>
        </BreadcrumbItem>
        {category ? <>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href={`/shop/${category}`}>{category}</BreadcrumbLink>
        </BreadcrumbItem>
        </> :''}
        {product ? <>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage className='cursor-pointer'>{product}</BreadcrumbPage>
        </BreadcrumbItem>
        </> :""}
      </BreadcrumbList>
    </Breadcrumb>
  </div>
  )
}
