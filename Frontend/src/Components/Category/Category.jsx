import "./Category.css";

const Category = ({ categoryName, imgUrl, numberOfItems, bgColor, description }) => {
  return (
    <div
      className="d-flex align-items-center p-3 rounded gap-2 position-relative category-card"
      style={{ backgroundColor: bgColor, cursor: "pointer" }}
    >
      <div style={{ position: "relative", marginRight: "15px" }}>
        <img src={imgUrl} alt={categoryName} className="category-image" />
      </div>
      <div>
        <h6 className="text-white mb-1">{categoryName}</h6>
        <p className="text-light mb-1 small">{description}</p>
        <p className="text-white mb-0">{numberOfItems} Items</p>
      </div>
    </div>
  );
};

export default Category;
