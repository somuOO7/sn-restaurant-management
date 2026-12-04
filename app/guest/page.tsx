"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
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

export default function Page() {
  const { filters, menu } = useMenu();

  const tabItems = [
    { id: "all", label: "All" },
    { id: "veg", label: "Veg" },
    { id: "non-veg", label: "Non veg" },
  ];

  return (
    <div className="p-4 flex flex-col gap-4">
      <Header type="guest-with-table" title="restaurant name" />

      <TitleSection />

      <Search />

      <TabSelector items={tabItems} />

      <Filter items={filters} />

      <p className="font-semibold text-lg">Start with something good</p>

      {menu.map((item) => (
        <MenuTile
          key={item.id}
          id={item.id}
          title={item.title}
          subtitle={item.subtitle}
          category={item.category}
          price={item.price}
          image={item.image}
        />
      ))}

      <Link
        href="/guest/cart"
        className="fixed bottom-4 left-4 right-4 flex bg-black text-white rounded-xl h-14 items-center justify-between p-4 cursor-pointer"
      >
        <div className="flex items-center gap-2 bg-gray-600 rounded-full px-4 py-1">
          <ShoppingCart />
          <p>3</p>
        </div>
        <h1 className="font-semibold">View cart</h1>
        <p className="font-semibold">{amountFormatterWithDecimal(20)}</p>
      </Link>
    </div>
  );
}
