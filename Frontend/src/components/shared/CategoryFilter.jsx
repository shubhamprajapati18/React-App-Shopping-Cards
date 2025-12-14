const CategoryFilter = ({ selected, onChange }) => {
  return (
    <div className="filter">
      <label>Category:</label>
      <select value={selected} onChange={(e) => onChange(e.target.value)}>
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Grocery">Grocery</option>
      </select>
    </div>
  );
};

export default CategoryFilter;
