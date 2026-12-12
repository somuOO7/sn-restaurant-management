"use client";

import { getMenu } from "@/services/menuAPI";
import { MenuItem } from "@/types/menuItem";
import { useCallback, useEffect, useState } from "react";

export const useMenu = () => {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [filters, setFilters] = useState<string[]>([]);

  const getAllMenu = useCallback(async (): Promise<MenuItem[]> => {
    const data = await getMenu();
    return data;
  }, []);

  const getMenuById = useCallback(async (id: string): Promise<MenuItem> => {
    const data = await getMenu();
    return data.find((item) => item.id === id) || ({} as MenuItem);
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadMenu = async () => {
      const data = await getAllMenu();
      if (isMounted) {
        setMenu(data);
        const uniqueFilters = new Set<string>(
          data.flatMap((item) => item.filters ?? []),
        );
        setFilters(["All", ...Array.from(uniqueFilters)]);
      }
    };

    loadMenu();

    return () => {
      isMounted = false;
    };
  }, [getAllMenu]);

  return { filters, menu, getAllMenu, getMenuById };
};
