import { ShoppingBasket } from "lucide-react";
import {
  header,
  logo,
  cartContainer,
  cartText,
  cartTitle,
  cartCount,
} from "./variants/Navbat.variants";

export function Navbar() {
  return (
    <header className={header()}>
      <h1 className={logo()}>WeMovies</h1>

      <div className={cartContainer()}>
        <div className={cartText()}>
          <span className={cartTitle()}>Meu Carrinho</span>
          <span className={cartCount()}>3 itens</span>
        </div>
        <ShoppingBasket size={24} />
      </div>
    </header>
  );
}
