import { useSelector } from "react-redux";
import { useFetchProducts } from "../hooks/useFetchProducts";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const { products, error } = useFetchProducts();
  const search = useSelector(state => state.cart.search);

  if (error) return <p>{error}</p>;

  return (
    <div className="grid">
      {products
        .filter(p => p.title.toLowerCase().includes(search.toLowerCase()))
        .map(product => (
          <ProductItem key={product.id} product={product} />
        ))}
    </div>
  );
}
