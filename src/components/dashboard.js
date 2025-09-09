import React from "react";
import Category from "./Category";

function Dashboard({ categories, setCategories }) {
  return (
    <div>
      {categories.map((category) => (
        <Category
          key={category.id}
          category={category}
          categories={categories}
          setCategories={setCategories}
        />
      ))}
    </div>
  );
}

export default Dashboard;
