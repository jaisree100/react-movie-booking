const products=[
    {id:1,name:"Laptop",price:65000,inStock:true},
    {id:2,name:"Smartphone",price:45000,inStock:false},
    {id:3,name:"Headphones",price:1500,inStock:true},
    {id:4,name:"Smartwatch",price:12000,inStock:true},
    {id:5,name:"Tablet",price:25000,inStock:false}
]
export default function ProductList(){
    const prices=products.filter(product => product.price <=25000 && product.inStock)
    const listItems=prices.map(product=>
        <li key={product.id}>
        <p>{product.name} - ₹ {product.price}</p>
        </li>
    )
    return(
        <div>
            <ul>{listItems}</ul>
        </div>
    )

}