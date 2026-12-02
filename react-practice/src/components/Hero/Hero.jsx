import { useEffect, useState } from "react";
import { getProducts } from "../../api/products";
import HeroContent from "./HeroContent";
import HeroMedia from "./HeroMedia";

function Hero() {
  const [productCount, setProductCount] = useState(null);
  const [countError, setCountError] = useState("");

  useEffect(() => {
    let isActive = true;

    getProducts()
      .then((products) => {
        const count = products.reduce((total, product) => {
          const quantity = Number(product.quantity);
          return total + (Number.isFinite(quantity) && quantity > 0 ? quantity : 0);
        }, 0);

        if (isActive) {
          setProductCount(count);
        }
      })
      .catch((error) => {
        if (isActive) {
          setCountError(error.message);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-20">
        <HeroContent
          label="Новое поступление · 2026"
          title="Мотоцикл, который ведёт вперёд"
          description="Спортбайки, круизеры, эндуро и туристические модели — проверенные мотоциклы с гарантией, честной историей и выгодным трейд-ином."
        />

        <HeroMedia
          image="/images/moto.jpg"
          productCount={productCount}
          countError={countError}
        />
      </div>
    </section>
  );
}

export default Hero;
