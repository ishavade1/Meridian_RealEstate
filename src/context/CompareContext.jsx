import { createContext, useContext, useEffect, useState } from 'react';

const CompareContext = createContext();
const MAX_COMPARE = 3;

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState(() => {
    try {
      const saved = localStorage.getItem('meridian-compare');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('meridian-compare', JSON.stringify(compareList));
  }, [compareList]);

  const toggleCompare = (id) => {
    setCompareList((prev) => {
      if (prev.includes(id)) return prev.filter((c) => c !== id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  };

  const clearCompare = () => setCompareList([]);
  const isComparing = (id) => compareList.includes(id);

  return (
    <CompareContext.Provider
      value={{ compareList, toggleCompare, clearCompare, isComparing, maxCompare: MAX_COMPARE }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export const useCompare = () => useContext(CompareContext);
