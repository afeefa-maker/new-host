"use client"

import { useEffect, useState } from "react";
import { ProductsService } from "../services/products_service";
import ProductPageClient from "./ProductPageClient";

export default function ProductsPage() {

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const loadProducts = async () => {
      try {
        const data = await ProductsService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();

  }, []);

  if (loading) {
    return (
      <div className="container mt-4 text-center">
        <h4>Loading products...</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h3 className="text-center mb-4">Product List</h3>

      <div className="row">
        <ProductPageClient products={products} />
      </div>
    </div>
  );
}