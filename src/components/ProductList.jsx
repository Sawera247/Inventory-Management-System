import React from "react";
import { useSelector } from "react-redux";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const user = useSelector(s => s.auth.user);
  const products = useSelector(s => s.products.items);

  const userProducts = products.filter(p => p.userId === user?.uid);

  if (userProducts.length === 0)
    return <p className="text-[#B0B0B0]">No products added yet.</p>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {userProducts.map((product) => (
        <ProductCard key={product.id} product={product} showActions={false} />
      ))}
    </div>
  );
}
