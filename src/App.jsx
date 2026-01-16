import { Suspense, lazy } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

const ProductList = lazy(() => import("./components/ProductList"));

export default function App() {
  return (
    <>
      <Header />
      <Suspense fallback={<h2>Loading...</h2>}>
        <ProductList />
      </Suspense>

      <Footer/>
    </>
  );
}
