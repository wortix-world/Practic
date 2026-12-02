import { Link } from "react-router";

function PopularItem({ item }) {
  return (
    <Link
      className="block basis-1/4 shrink-0 snap-start overflow-hidden rounded-xl border border-neutral-200 text-inherit no-underline max-md:basis-1/2"
      to={`/products?category=${encodeURIComponent(item.category)}`}
    >
      <img
        className="block aspect-5/4 w-full object-cover hover:scale-110 transition-transform duration-300"
        src={item.image}
        alt={item.title}
      />
      <span className="flex items-center justify-between p-3">
        <span>{item.title}</span>
        <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export default PopularItem;