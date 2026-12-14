import { useContext } from "react";
import { ComposerContext } from "../context/ComposerContext";

export function useComposer() {
  const context = useContext(ComposerContext);
  if (!context) {
    throw new Error("useComposer must be used inside <ComposerProvider>");
  }
  return context;
}
