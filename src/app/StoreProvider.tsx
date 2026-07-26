"use client";

import { type ReactNode, useState } from "react";

import { Provider } from "react-redux";

import { type AppStore, makeStore } from "@/src/store/redux/store";

interface StoreProviderProps {
  children: ReactNode;
}

export default function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState<AppStore>(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}
