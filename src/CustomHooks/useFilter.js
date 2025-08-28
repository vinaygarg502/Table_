import { useMemo } from "react";
const useFilter = ({ data, searchTerm, filterKey, filterByRole, isActive }) => {
  const filteredData = useMemo(() => {
    return data
      .filter((item) => {
        return searchTerm
          ? item[filterKey].toLowerCase().includes(searchTerm.toLowerCase())
          : true;
      })
      .filter((item) => (filterByRole ? item.role === filterByRole : true))
      .filter((item) => (isActive ? item.isActive : true));
  }, [data, searchTerm, filterByRole, isActive, filterKey]);

  return filteredData;
};

export default useFilter;
