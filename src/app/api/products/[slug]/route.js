import { products } from "../../../feature/products/data/products";

export async function GET(request, { params }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  return product
    ? Response.json(product)
    : Response.json({ error: "Not found" }, { status: 404 });
}