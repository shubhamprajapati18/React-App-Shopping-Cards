const ProductCard = ({ product }) => {
  return (
    <div className="card">
      <div className="image-wrapper">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="card-content">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p className="price">₹{product.price}</p>
        <button>Buy Now</button>
      </div>
    </div>
  );
};

export default ProductCard;
