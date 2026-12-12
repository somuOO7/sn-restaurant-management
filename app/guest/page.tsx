"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Filter,
  Header,
  MenuTile,
  Search,
  TabSelector,
  TitleSection,
} from "@/app/_components";
import { useMenu } from "@/hooks/useMenu";
import { amountFormatterWithDecimal } from "@/lib/amountFormatter";
import {
  handleGetItemFromCart,
  handleUpdateCartItemQty,
} from "@/lib/localStorage";
import { CartStorageItem } from "@/types/cartStorageItem";

export default function Page() {
  const { filters, menu } = useMenu();
  const [menuItems, setMenuItems] = useState(menu);
  const [categoryType, setCategoryType] = useState("all");
  const [filterType, setFilterType] = useState("All");
  const [cartData, setCartData] = useState<CartStorageItem[] | null>(null);

  const tabItems = [
    { id: "all", label: "All" },
    { id: "veg", label: "Veg" },
    { id: "non-veg", label: "Non veg" },
  ];

  const getTotalCartAmount = () => {
    let totalAmount = 0;

    if (cartData?.length) {
      for (let i = 0; i < cartData?.length; i++) {
        totalAmount +=
          (menu.find((item) => item.id === cartData[i].id)?.price || 0) *
          cartData[i].quantity;
      }
    }

    return totalAmount;
  };

  const filterMenu = () => {
    let filteredMenu = menu;
    if (categoryType !== "all") {
      filteredMenu = filteredMenu.filter(
        (item) => item.category === categoryType,
      );
    }

    if (filterType !== "All") {
      filteredMenu = filteredMenu.filter((item) =>
        item.filters.includes(filterType),
      );
    }

    setMenuItems(filteredMenu);
  };

  useEffect(() => {
    const cart = handleGetItemFromCart();
    if (cart) {
      setCartData(cart);
    }
  }, []);

  useEffect(() => {
    setMenuItems(menu);
  }, [menu]);

  useEffect(() => {
    filterMenu();
  }, [filterType, categoryType]);

  return (
    <div className="p-4 flex flex-col gap-4">
      <Header type="guest-with-table" title="restaurant name" />

      <TitleSection />

      <Search />

      <TabSelector
        items={tabItems}
        onChange={(t) => {
          setCategoryType(t);
        }}
      />

      <Filter items={filters} onChange={(type) => setFilterType(type)} />

      <p className="font-semibold text-lg">Start with something good</p>

      {menuItems.map((item) => (
        <MenuTile
          key={item.id}
          id={item.id}
          title={item.title}
          subtitle={item.subtitle}
          category={item.category}
          price={item.price}
          image={item.image}
          qty={
            cartData?.find((cartItem) => cartItem.id === item.id)?.quantity || 0
          }
          onChangeQty={(type) => {
            handleUpdateCartItemQty(item.id, type);
            setCartData(handleGetItemFromCart());
          }}
        />
      ))}

      <Link
        href="/guest/cart"
        className="fixed bottom-4 left-4 right-4 flex bg-black text-white rounded-xl h-14 items-center justify-between p-4 cursor-pointer"
      >
        <div className="flex items-center gap-2 bg-gray-600 rounded-full px-4 py-1">
          <ShoppingCart />
          <p>{cartData?.length}</p>
        </div>
        <h1 className="font-semibold">View cart</h1>
        <p className="font-semibold">
          {amountFormatterWithDecimal(getTotalCartAmount())}
        </p>
      </Link>
    </div>
  );
}
