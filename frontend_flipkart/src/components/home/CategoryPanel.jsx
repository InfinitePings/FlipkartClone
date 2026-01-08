import { CATEGORIES } from "../../utils/constants";
import CategoryCard from "../common/CategoryCard";
import "../../style/CategoryPanel.css";

const CategoryPanel = () => {
  return (
    <div className="category-panel">
      {CATEGORIES.map((cat) => (
        <CategoryCard key={cat.name} {...cat} />
      ))}
    </div>
  );
};

export default CategoryPanel;
