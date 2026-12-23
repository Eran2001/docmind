import { useEffect, useState } from "react";

/** The folders ticked for a bulk action. Escape lets go of them all. */
export const useFolderSelection = () => {
  const [ids, setIds] = useState<string[]>([]);

  const handleToggle = (id: string) => setIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  const handleClear = () => setIds([]);

  useEffect(() => {
    if (ids.length === 0) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIds([]);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [ids.length]);

  return { ids, setIds, handleToggle, handleClear };
};
