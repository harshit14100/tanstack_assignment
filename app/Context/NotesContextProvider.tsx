import { useEffect, useState, type ReactNode } from "react";
import { NotesContext } from "./NewContext";
import type { Folder } from "../types/Types";

export const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [refetchKey, setRefetchKey] = useState(0);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [selectedFolderName, setSelectedFolderName] = useState<string | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [folders, setFolders] = useState<Folder[]>([]);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem("theme");
    return stored ? stored === "dark" : true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const triggerRefetch = () => setRefetchKey((k) => k + 1);
  const setSelectedFolder = (id: string, name: string) => {
    setSelectedFolderId(id);
    setSelectedFolderName(name);
  };

  const clearSelectedFolder = () => {
    setSelectedFolderId(null);
    setSelectedFolderName(null);
  };

  const toggleTheme = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };

  const activeFolderName =
    selectedFolderName ||
    folders?.find((f) => f.id === selectedFolderId)?.name ||
    null;

  return (
    <NotesContext
      value={{
        refetchKey,
        triggerRefetch,
        folders,
        setFolders,
        selectedFolderName: activeFolderName,
        selectedFolderId,
        setSelectedFolder,
        clearSelectedFolder,
        searchQuery,
        setSearchQuery,
        isDarkMode,
        toggleTheme,
      }}
    >
      {children}
    </NotesContext>
  );
};
