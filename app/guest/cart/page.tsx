"use client";

import { useEffect, useState } from "react";
import { handleGetItemFromCart } from "@/lib/localStorage";
import { CartStorageItem } from "@/types/cartStorageItem";
import { Header } from "@/app/_components";

export default function Cart() {
  const [data, setData] = useState<CartStorageItem[]>([]);

  useEffect(() => {
    setData(handleGetItemFromCart());
  }, []);

  return (
    <div className="p-4 flex flex-col gap-4">
      <Header type="guest-normal" title="Your cart" />

      <Header type="guest-with-table" title="A little feast for your table." />

      <p className="text-sm text-gray-600">
        {data.length} items • freshly made to order
      </p>
      {JSON.stringify(data)}
    </div>
  );
}
