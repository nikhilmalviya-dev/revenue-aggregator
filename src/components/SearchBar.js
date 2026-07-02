const SearchBar = ({ id, label, value, onChange, placeholder }) => {
  return (
    <div className="search-bar">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
};

export default SearchBar;
