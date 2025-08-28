import React, {
  useState,
  useMemo,
  useRef,
  useEffect,
  useCallback,
} from "react";
import useFilter from "../CustomHooks/useFilter";
import "./table.css";

interface User {
  id: number;
  name: string;
  age: number;
  role: string;
  isActive: boolean;
}

// Define the props type for the Table component
interface TableProps {
  users: User[];
}

const Table: React.FC<TableProps> = ({ users }) => {
  const tableHeaderData = ["id", "name", "age", "role", "isActive"];
  const [sortConfig, setSortConfig] = useState<{
    key: string | null;
    direction: "asc" | "desc";
  }>({ key: null, direction: "" });
  const [searchText, setSearchText] = useState<string>("");
  const [filterByRole, setFilterByRole] = useState<string>("");
  const [isActive, setIsActive] = useState<boolean>(false);
  const timeoutID = useRef(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const debouncedHandler = useCallback((value: string) => {
    setSearchText(value);
    if (timeoutID.current) {
      clearTimeout(timeoutID.current);
    }

    timeoutID.current = setTimeout(() => {
      console.log(value);
      setSearchTerm(value);
    }, 500);
  }, []);

  useEffect(() => {
    return () => {
      clearTimeout(timeoutID.current);
    };
  }, []);

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return users;
    return [...users].sort((a, b) => {
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? 1 : -1;
      }
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "asc" ? -1 : 1;
      }
      return 0;
    });
  }, [sortConfig]);

  // const filteredData = useMemo(() => {
  //   return sortedData
  //     .filter((item) => {
  //       return searchTerm
  //         ? item.name.toLowerCase().includes(searchTerm.toLowerCase())
  //         : true;
  //     })
  //     .filter((item) => (filterByRole ? item.role === filterByRole : true))
  //     .filter((item) => (isActive ? item.isActive : true));
  // }, [sortedData, searchTerm, filterByRole, isActive]);

  const filteredData = useFilter({
    data: sortedData,
    searchTerm,
    filterKey: "name",
    filterByRole,
    isActive,
  });

  const handleSort = (key: string) => {
    console.log(key);
    setSortConfig((prev) => {
      if (prev.key === key && prev.direction === "asc") {
        return { ...prev, direction: "desc" };
      }
      return { key: key, direction: "asc" };
    });
  };
  return (
    <div className="table-container">
      <form>
        <input
          type="text"
          value={searchText}
          placeholder="Search by name"
          onChange={(e) => debouncedHandler(e.target.value)}
        />
        <select
          value={filterByRole}
          onChange={(e) => setFilterByRole(e.target.value)}
        >
          <option value="">All</option>
          <option value="Engineer">Engineer</option>
          <option value="Designer">Designer</option>
          <option value="Manager">Manager</option>
          <option value="HR">HR</option>
        </select>
        <input
          type="checkbox"
          value={isActive}
          onChange={(e) => setIsActive(!isActive)}
        />
      </form>
      <table>
        <thead>
          <tr>
            {tableHeaderData.map((ih) => (
              <td key={ih} onClick={() => handleSort(ih)}>
                {ih}{" "}
                {sortConfig.key === ih
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : ""}
              </td>
            ))}
          </tr>
        </thead>
        <tbody>
          {filteredData.length ? (
            filteredData.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.role}</td>
                <td>{String(user.isActive)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td>No data found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
