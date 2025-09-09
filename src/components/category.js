import React, { useState } from "react";
import Widget from "./Widget";
import AddWidgetForm from "./AddWidgetForm";

function Category({ category, categories, setCategories }) {
  const [showForm, setShowForm] = useState(false);

  const addWidget = (newWidget) => {
    const updatedCategories = categories.map((cat) =>
      cat.id === category.id
        ? { ...cat, widgets: [...cat.widgets, newWidget] }
        : cat
    );
    setCategories(updatedCategories);
  };

  const removeWidget = (widgetId) => {
    const updatedCategories = categories.map((cat) =>
      cat.id === category.id
        ? { ...cat, widgets: cat.widgets.filter((w) => w.id !== widgetId) }
        : cat
    );
    setCategories(updatedCategories);
  };

  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h2>{category.categoryName}</h2>
      <button onClick={() => setShowForm(!showForm)}>+ Add Widget</button>
      {showForm && <AddWidgetForm addWidget={addWidget} />}
      <div>
        {category.widgets.map((widget) => (
          <Widget
            key={widget.id}
            widget={widget}
            removeWidget={removeWidget}
          />
        ))}
      </div>
    </div>
  );
}

export default Category;
