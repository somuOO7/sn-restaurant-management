import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";
import { MenuItem } from "@/types/menuItem";

const itemsCollectionRef = collection(db, "menu");

export const getMenu = async (): Promise<MenuItem[]> => {
  const snapshot = await getDocs(itemsCollectionRef);
  return snapshot.docs.map((doc) => ({
    ...(doc.data() as Omit<MenuItem, "id">),
    id: doc.id,
  }));
};
