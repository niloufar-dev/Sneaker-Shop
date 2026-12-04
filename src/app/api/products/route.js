import { products } from "../../feature/products/data/products";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  const category = searchParams.get("category");
  const q = searchParams.get("q")?.toLowerCase();

  let result = products;
  if (id) result = result.filter((p) => p.id === Number(id));
  if (category) result = result.filter((p) => p.category === category);
  if (q) result = result.filter((p) => p.name.toLowerCase().includes(q));

  return Response.json(result);
}