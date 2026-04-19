const Product = ({ product }) => {

    const {id , name ,price,category,inStock,description} = product;
  return (
    <div className="card w-96 bg-base-100 card-md shadow-sm">
      <div className="card-body">
        <h2 className="card-title">{name}</h2>
        <p>{category}</p>
        <p>${price}</p>
        <p>{description}</p>
        <div className="justify-end card-actions">
          <button className="btn inStock btn-primary">Buy Now</button>
        </div>
      </div>
    </div>
  );
};

export default Product;
