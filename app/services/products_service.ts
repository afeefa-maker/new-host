import { ServiceBase } from "./ServiceBase"

export class ProductsService extends ServiceBase {

  static async getProducts() {
    const response = await fetch(this.getUrl('/products'), {
      cache: "no-store"
    })

    if (!response.ok) {
      console.error("API Error:", response.status)
      return []
    }

    return await response.json()
  }

  static async getProductsById(id: number) {
    const response = await fetch(this.getUrl(`/products/${id}`), {
      cache: "no-store"
    })

    if (!response.ok) {
      console.error("API Error:", response.status)
      return null
    }

    return await response.json()
  }

}