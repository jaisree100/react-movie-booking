export default function Card(props){
    return(
        <>
        <div>
            <img src={props.imgId} alt={props.desName}/>
            <p>{props.description}</p>
            <p>${props.amount}</p>
            <button>ADD TO CART</button>
        </div>
        </>
    )
}