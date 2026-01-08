const CategoryCard = ({ name, image }) => {
  return (
    <a href="#" className="text-center">
      <img src={image} alt={name} className="w-16 h-16 mx-auto" />
      <p className="text-sm mt-2 font-medium">{name}</p>
    </a>
  );
};

export default CategoryCard;
    