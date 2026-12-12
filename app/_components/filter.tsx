"use client";

import { useState } from "react";

export default function Filter({
  items,
  onChange,
}: {
  items: string[];
  onChange: (type: string) => void;
}) {
  const [selectedFilterId, setSelectedFilterId] = useState("All");

  return (
    <div className="flex gap-2">
      {items.map((item, idx) => (
        <button
          key={idx}
          className={`px-2 py-1 rounded-xl text-xs font-semibold ${selectedFilterId === item ? "bg-black text-white" : "bg-gray-200 text-black"}`}
          onClick={() => {
            setSelectedFilterId(item);
            onChange(item);
          }}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
