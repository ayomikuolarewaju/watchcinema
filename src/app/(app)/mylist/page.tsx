"use client";
import { useState, useEffect } from "react";
import { getList } from "@/app/(app)/api/action";

type UserListItem = {
  id: string;
  createdAt: Date;
  userDataId: string;
};

export default function MyListPage() {
  const [list, setList] = useState<UserListItem[] | undefined>(undefined);

  useEffect(() => {
    const data = async () => {
      try {
        const res = await getList();
        console.log(res);
        setList(res ?? []);
      } catch (err) {
        console.error("Error fetching movies:", err);
      }
    };
    data();
  }, []);

  return <div></div>;
}
