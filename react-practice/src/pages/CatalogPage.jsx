import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import CatalogFilters from "../components/Catalog/CatalogFilters";
import ProductGrid from "../components/Catalog/ProductGrid";
import { getProducts } from "../api/products";
import ProductSort from "../components/Catalog/ProductSort";

function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minDisplacement, setMinDisplacement] = useState("");
  const [maxDisplacement, setMaxDisplacement] = useState("");
  const [sort, setSort] = useState("default");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  const categories = [...new Set(products.map((product) => product.category))];
  const requestedCategory = searchParams.get("category");
  const category = categories.includes(requestedCategory)
    ? requestedCategory
    : "Все";
  const prices = products
    .map((product) => Number(product.price))
    .filter(Number.isFinite);
  const displacements = products
    .map((product) => Number(product.engineDisplacement))
    .filter((value) => Number.isFinite(value) && value > 0);
  const priceMin = prices.length ? Math.min(...prices) : 0;
  const priceMax = prices.length ? Math.max(...prices) : 0;
  const displacementMin = displacements.length
    ? Math.min(...displacements)
    : 0;
  const displacementMax = displacements.length
    ? Math.max(...displacements)
    : 0;

  const handleCategoryChange = (nextCategory) => {
    const nextSearchParams = new URLSearchParams(searchParams);
    if (nextCategory === "Все") {
      nextSearchParams.delete("category");
    } else {
      nextSearchParams.set("category", nextCategory);
    }
    setSearchParams(nextSearchParams, { replace: true });
  };

  const resetFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setMinDisplacement("");
    setMaxDisplacement("");
    setSort("default");
    setSearchParams({}, { replace: true });
    setFiltersOpen(false);
  };

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesCategory =
        category === "Все" || product.category === category;
      const matchesMinPrice =
        minPrice === "" || product.price >= Number(minPrice);
      const matchesMaxPrice =
        maxPrice === "" || product.price <= Number(maxPrice);
      const matchesSearch = product.name.toLowerCase().includes(query);
      const hasDisplacementFilter =
        minDisplacement !== "" || maxDisplacement !== "";
      const displacement = Number(product.engineDisplacement);
      const matchesDisplacement =
        !hasDisplacementFilter ||
        (Number.isFinite(displacement) &&
          displacement > 0 &&
          (minDisplacement === "" ||
            displacement >= Number(minDisplacement)) &&
          (maxDisplacement === "" ||
            displacement <= Number(maxDisplacement)));

      return (
        matchesCategory &&
        matchesSearch &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesDisplacement
      );
    });

    if (sort === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name-asc") {
      result.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    } else if (sort === "name-desc") {
      result.sort((a, b) => b.name.localeCompare(a.name, "ru"));
    }

    return result;
  }, [
    products,
    category,
    search,
    minPrice,
    maxPrice,
    minDisplacement,
    maxDisplacement,
    sort,
  ]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <h1 className="mb-2 text-2xl font-semibold sm:text-3xl">
        Каталог мотоциклов
      </h1>

      {loading ? (
        <p>Загрузка товаров...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="sticky top-0 z-30 -mx-4 mb-4 flex items-center justify-between border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 md:static md:mx-0 md:border-0 md:bg-transparent md:px-0 md:py-0 md:backdrop-blur-none">
            <p className="text-sm text-gray-600">
              Найдено товаров:{" "}
              <span className="font-semibold text-gray-950">
                {visibleProducts.length}
              </span>
            </p>

            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="rounded-lg bg-emerald-800 px-4 py-2 text-sm font-medium text-white md:hidden"
            >
              Фильтры
            </button>
          </div>
          <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[240px_1fr]">
            <CatalogFilters
              minPrice={minPrice}
              onMinPriceChange={setMinPrice}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
              minDisplacement={minDisplacement}
              onMinDisplacementChange={setMinDisplacement}
              maxDisplacement={maxDisplacement}
              onMaxDisplacementChange={setMaxDisplacement}
              priceMin={priceMin}
              priceMax={priceMax}
              displacementMin={displacementMin}
              displacementMax={displacementMax}
              categories={categories}
              category={category}
              onCategoryChange={handleCategoryChange}
              onReset={resetFilters}
              search={search}
              onSearchChange={setSearch}
              open={filtersOpen}
              onClose={() => setFiltersOpen(false)}
            />

            <div className="space-y-5">
              <ProductSort sort={sort} onSortChange={setSort} />
              <ProductGrid products={visibleProducts} />
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default CatalogPage;
