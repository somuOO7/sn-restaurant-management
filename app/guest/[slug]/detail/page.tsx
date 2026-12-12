"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { amountFormatterWithDecimal } from "@/lib/amountFormatter";
import { MenuItem } from "@/types/menuItem";
import { Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { handleAddItemToCart } from "@/lib/localStorage";
import { useMenu } from "@/hooks/useMenu";

function MenuDetailContent() {
  const { slug } = useParams<{ slug: string }>();
  const [isAdded, setIsAdded] = useState(false);
  const [instructions, setInstructions] = useState("");
  const [menuDetail, setMenuDetail] = useState<MenuItem | null>(null);

  const { getMenuById } = useMenu();

  useEffect(() => {
    if (!slug) return;
    let isMounted = true;

    const loadMenuDetail = async () => {
      const data = await getMenuById(slug);
      if (isMounted) {
        setMenuDetail(data);
      }
    };

    loadMenuDetail();

    return () => {
      isMounted = false;
    };
  }, [slug, getMenuById]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "veg":
        return "bg-green-200 text-green-800";
      case "non-veg":
        return "bg-red-200 text-red-800";
      default:
        return "bg-green-200 text-green-800";
    }
  };

  const getCategoryText = (category: string) => {
    switch (category) {
      case "veg":
        return "VEG";
      case "non-veg":
        return "NON VEG";
      default:
        return "VEG";
    }
  };

  if (!menuDetail) {
    return <div className="p-4 text-sm text-gray-500">Loading...</div>;
  }

  return (
    <div className="p-4 flex-1 flex flex-col gap-4 pb-28">
      <div className="flex items-start gap-4">
        <div className="relative size-20 bg-orange-100 text-orange-800 rounded-xl flex flex-col justify-center items-center gap-2 shrink-0 overflow-hidden">
          {!menuDetail.image ? (
            <>
              <ImageIcon />
              <p className="text-xs">PHOTO</p>
            </>
          ) : (
            <Image
              src={menuDetail.image}
              alt={menuDetail.title}
              fill
              sizes="80px"
              className="object-cover"
            />
          )}
        </div>

        <div>
          <div
            className={`w-fit px-2 rounded-xl font-semibold text-xs ${getCategoryColor(menuDetail.category)} mb-3`}
          >
            {getCategoryText(menuDetail.category)}
          </div>

          <h1 className="text-xl font-bold">{menuDetail.title}</h1>
        </div>
      </div>

      <p className="text-gray-500 text-sm">{menuDetail.subtitle}</p>

      {/* Separator */}
      <div className="h-0.5 w-full bg-gray-200" />

      {/* Spice level */}
      {menuDetail?.details?.spiceLevel && (
        <div className="flex items-center justify-between">
          <h1 className="font-semibold">Spice level</h1>

          <div className="flex">
            {[...Array(menuDetail?.details?.spiceLevel ?? 0)].map(
              (_, index) => (
                <span key={index}>🌶️</span>
              ),
            )}
          </div>
        </div>
      )}

      {/* Ingredients */}
      <div className="flex justify-between gap-4">
        <h1 className="font-semibold">Ingredients</h1>

        <p className="text-gray-500 text-sm text-end">
          {menuDetail.details?.ingredients?.join(", ")}
        </p>
      </div>

      {/* Cooking instruction */}
      <div className="flex flex-col gap-2">
        <h1 className="font-semibold">Cooking instructions</h1>
        <textarea
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          className="border border-gray-300 rounded-md p-2 w-full h-20 resize-none bg-white"
          placeholder="Anything we should know? e.g. no onions..."
        />
      </div>

      <p className="text-xs">Please tell your waiter about any allergies.</p>

      {/* Bottom Part */}
      <div className="fixed bottom-4 left-4 right-4 z-20">
        <div className="h-0.5 w-full bg-gray-200 mb-4" />
        <button
          className={`w-full rounded-xl font-semibold p-3 text-white transition-all cursor-pointer ${
            isAdded ? "bg-green-600" : "bg-orange-500 active:scale-[0.98]"
          }`}
          onClick={(e) =>
            handleAddItemToCart(e, menuDetail.id, instructions, setIsAdded)
          }
        >
          {isAdded
            ? "Added to Cart ✓"
            : `Add to Cart • ${amountFormatterWithDecimal(menuDetail.price)}`}
        </button>
      </div>
    </div>
  );
}

export default function MenuDetailPage() {
  return (
    <Suspense
      fallback={<div className="p-4 text-sm text-gray-500">Loading...</div>}
    >
      <MenuDetailContent />
    </Suspense>
  );
}
