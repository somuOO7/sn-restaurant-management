"use client";

import { Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { amountFormatterWithDecimal } from "@/lib/amountFormatter";

export default function MenuTile({
  id,
  title,
  subtitle,
  category,
  price,
  image = null,
  qty = 0,
  onChangeQty,
}: {
  id?: string;
  title: string;
  subtitle: string;
  category: string;
  price: number;
  image?: string | null;
  qty: number;
  onChangeQty: (type: "add" | "subtract") => void;
}) {
  const router = useRouter();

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

  const handleItemCount = (e: React.MouseEvent, type: "add" | "subtract") => {
    e.stopPropagation();
    onChangeQty(type);
  };

  const handleNavigateToDetailsPage = () => {
    router.push(`/guest/${id}/detail`);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className="bg-white flex p-2 rounded-xl gap-2 text-left cursor-pointer border-2 border-orange-100"
      onClick={() => {
        if (id) {
          handleNavigateToDetailsPage();
        }
      }}
    >
      <div className="relative size-28 bg-orange-100 text-orange-800 rounded-xl flex flex-col justify-center items-center gap-4 shrink-0 overflow-hidden">
        {!image ? (
          <>
            <ImageIcon />
            <p className="text-xs">PHOTO</p>
          </>
        ) : (
          <Image
            src={image}
            alt={title}
            fill
            sizes="112px"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h1 className="font-semibold">{title}</h1>
          <p className="text-xs">{subtitle}</p>
        </div>

        <div
          className={`w-fit px-2 py-1 rounded-4xl ${getCategoryColor(category)} font-semibold text-xs`}
        >
          {getCategoryText(category)}
        </div>

        <div className="flex items-center justify-between">
          <p className="font-semibold">{amountFormatterWithDecimal(price)}</p>
          {qty === 0 ? (
            <button
              className="bg-orange-100 text-orange-800 rounded-xl px-2 py-1 font-semibold text-sm"
              onClick={handleNavigateToDetailsPage}
            >
              + Add
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                className="bg-orange-100 rounded-full text-orange-800 font-semibold text-sm size-7 flex items-center justify-center"
                onClick={(e) => handleItemCount(e, "subtract")}
              >
                -
              </button>
              <p>{qty}</p>
              <button
                className="bg-orange-100 rounded-full text-orange-800 font-semibold text-sm size-7 flex items-center justify-center"
                onClick={(e) => handleItemCount(e, "add")}
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
