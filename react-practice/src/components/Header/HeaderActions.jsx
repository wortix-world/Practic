import Search from "./Search";
import AccountAction from "./AccountAction";
import CartAction from "./CartAction";
import { useCart } from "../../context/CartContext";

function HeaderActions() {
  const { items } = useCart();
  const cartCount = items.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className="flex items-center gap-4">
      <Search />
      <AccountAction />
      <CartAction count={cartCount} />
    </div>
  );
}

export default HeaderActions;
