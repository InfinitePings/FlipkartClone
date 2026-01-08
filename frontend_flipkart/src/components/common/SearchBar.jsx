import "../../style/SearchBar.css";

const SearchBar = () => {
  return (
    <div className="searchbar-container">
      <span className="search-icon">
        <img src="../../assets/images/categories/54481.png" alt="" />
      </span>
      <input
        type="text"
        placeholder="Search for Products, Brands and More"
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;
