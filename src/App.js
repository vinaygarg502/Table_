// Features to Implement:
// Filtering:
// Filter users by role using a dropdown.
// Add a toggle to show only active users.
// Sorting:
// Allow sorting users by name and age in ascending or descending order via buttons or dropdown.
// Search:
// Provide an input field to search users by name (case-insensitive).

// Guide lines:
// Use functional components with hooks.
// Use an HTML table to render the data.
// Type the user list and props correctly using TypeScript.
// Avoid using any or implicit types.
// Minimal usage of third-party libraries (e.g., no lodash for sorting).

// Bonus Points:
// Implement debounce functionality for the search input.
// Make the filter, search, and sort logic reusable by creating custom hooks or utility functions.
// Add some basic tests for the filtering and sorting logic.

const users = [
  { id: 1, name: "Alice", age: 25, role: "Engineer", isActive: true },
  { id: 2, name: "Bob", age: 30, role: "Designer", isActive: false },
  { id: 3, name: "Charlie", age: 35, role: "Manager", isActive: true },
  { id: 4, name: "David", age: 28, role: "Engineer", isActive: true },
  { id: 5, name: "Eve", age: 22, role: "Designer", isActive: false },
  { id: 6, name: "Frank", age: 40, role: "Manager", isActive: true },
  { id: 7, name: "Grace", age: 26, role: "Engineer", isActive: false },
  { id: 8, name: "Hannah", age: 29, role: "Designer", isActive: true },
  { id: 9, name: "Ian", age: 32, role: "Engineer", isActive: true },
  { id: 10, name: "Jane", age: 27, role: "HR", isActive: false },
  { id: 11, name: "Kevin", age: 31, role: "HR", isActive: true },
  { id: 12, name: "Laura", age: 34, role: "Manager", isActive: false },
  { id: 13, name: "Mike", age: 37, role: "Designer", isActive: true },
  { id: 14, name: "Nina", age: 24, role: "HR", isActive: true },
  { id: 15, name: "Oscar", age: 38, role: "Engineer", isActive: true },
  { id: 16, name: "Pam", age: 29, role: "Designer", isActive: false },
  { id: 17, name: "Quinn", age: 33, role: "Manager", isActive: true },
  { id: 18, name: "Rachel", age: 23, role: "HR", isActive: false },
];

import "./styles.css";

import Table from "./DataTable/Table";

export default function App() {
  return (
    <div className="App">
      <Table users={users} />
    </div>
  );
}
