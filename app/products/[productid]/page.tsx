import { ProductsService } from "@/app/services/products_service"

export default async function ProductPage({ params }: any) {

  const { productid } = params
  const id = Number(productid)

  const product = await ProductsService.getProductsById(id)

  return (
    <div className="container mt-4">
      <h2>{product.title}</h2>
      <img src={product.image} width="200"/>
      <p>{product.description}</p>
      <h4>${product.price}</h4>
    </div>
  )
}