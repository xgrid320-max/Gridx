"use client";

import { createContext, useContext } from "react";

const RoomBackgroundContext = createContext<string | null>(null);

export function RoomBackgroundProvider({
  image,
  children,
}: {
  image: string;
  children: React.ReactNode;
}) {
  return <RoomBackgroundContext.Provider value={image}>{children}</RoomBackgroundContext.Provider>;
}

export function useRoomBackground() {
  return useContext(RoomBackgroundContext);
}
