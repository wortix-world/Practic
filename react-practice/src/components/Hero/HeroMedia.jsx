import ProductCounter from "./ProductCounter";

function HeroMedia({
  image,
  productCount,
  countError,
}) {
  return (
    <div className="relative">
      <img
        src={image}
        alt="Мотоцикл в салоне"
        className="h-[380px] w-full rounded-2xl object-cover"
      />

      <ProductCounter
        count={productCount}
        error={countError}
      />
    </div>
  );
}

export default HeroMedia;
