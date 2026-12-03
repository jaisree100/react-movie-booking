function ProductCard({product}){
    return(
    <div key={product._id} className="product">
    <div><img src={product.img} alt={product.name} /></div>
    <h4><strong>Name: </strong>{product.name}</h4>
    <p><strong>Category: </strong><i>{product.category}</i></p>
    <p><strong>Price: </strong>{product.price}</p>
    <p><strong>Description: </strong>{product.description}</p>
    <p><strong>Stock Quantity: </strong>{product.stockQuantity}</p>
    </div>
    )
}
export default ProductCard;