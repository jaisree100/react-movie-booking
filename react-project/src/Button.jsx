import './Button.css'


export default function Button({btnName}){
    return(
        <>
        <button className="start-btn">{btnName}</button>
        </>
    );
}

function Btn(props){
    return(
        <>
        <button className='finish-btn'>{props.fname}</button>
        </>
    )
}