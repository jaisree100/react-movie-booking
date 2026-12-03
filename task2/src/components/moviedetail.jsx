import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import {Spin,Alert} from 'antd';
import axios from 'axios';
import './moviedetail.css'
import { useCart } from '../CartContext';

function MovieDetail(){
    const {id}=useParams();
    const[data,setData]=useState(null);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const { addToCart } = useCart();
    const handleAddToCart = () => {
      if(!data) return;
      addToCart(data);
  };
    useEffect(()=>{
      const fetchData=async()=>{
      try{
        const response=await axios.get('https://backend-crud-one.vercel.app/product');
        const foundItem=response.data.find((prod)=>prod._id===id);
        setData(foundItem);
      }
      catch(err){
        setError(err.message);
      }
      finally{
        setLoading(false);
      }
    };
    fetchData();
  },[id]);
  if(loading) 
    return <div style={{textAlign:'center',justifyContent:'center',padding:"18px"}}><Spin size='large'/><br/>Loading Movie Details...</div>
  if(error) 
    return <Alert title="Error" description={error} type='error' showIcon/>
  if(!data)
    return <p style={{textAlign:'center',justifyContent:'center',padding:'18px'}}>Movie not Found!</p>
    return(
        <div key={data._id} className='details-content'>
            <div className='img-cls'><img src={data.image} alt={data.name}/></div>
            <div className='details-cls'>
            <p><b>Title: </b>{data.title}</p>
            <p><b>Release Date: </b>{data.releasedate}</p>
            <p><b>Director: </b>{data.director}</p>
            <p><b>Budget: </b>{data.budget}</p>
            <p><b>Price: </b>{data.ticketprice}</p>
            <p><b>Description: </b>{data.description}</p>
            <Link to='/cartdetail'><button className='cart-btn' onClick={handleAddToCart}>Add to cart</button></Link>
            <button>Book Now</button>
            </div>
        </div>
    );
}
export default MovieDetail;