export default function Card(props){
    return(
        <>
        <div className='card-container'>
            <img src={props.imgId} alt={props.desName}/>
            <h3 className='card-title'>{props.desName}</h3>
            <p className='card-description'>{props.description}</p>
            <p className='card-price' style={{ color: props.priceColor }}>${props.amount}</p>
            <button className='card-btn' style={{ backgroundColor: props.btnColor }}>ADD TO CART</button>
        </div>
        </>
    )
}
