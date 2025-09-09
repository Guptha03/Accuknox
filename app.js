import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import initialData from "./data";

function App() {
  const [categories, setCategories] = useState(initialData);

  return (
    <div>
      <h1>Dynamic Dashboard</h1>
      <Dashboard categories={categories} setCategories={setCategories} />
    </div>
  );
}

export default App;
