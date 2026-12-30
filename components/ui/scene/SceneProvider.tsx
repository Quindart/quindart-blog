"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { SceneId } from "@/lib/scene";
import Symbols from "./Symbols";

const SceneContext = createContext<SceneId>("bubbles");

export const useScene = () => useContext(SceneContext);

export default function SceneProvider({
  scene,
  children,
}: {
  scene: SceneId;
  children: ReactNode;
}) {
  return (
    <SceneContext.Provider value={scene}>
      <Symbols />
      {children}
    </SceneContext.Provider>
  );
}
