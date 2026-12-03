import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {Spin,Alert} from 'antd';
import './details.css'
import { useCart } from '../CartContext';

function Details(){
    const[data,setData]=useState(null);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const { addToCart } = useCart();
    const handleAddToCart = (item) => {
      if(!item) return;
      addToCart({...item});
  };
    useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get('https://backend-crud-one.vercel.app/product');
        setData(response.data || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
    if (loading) {
        return (<div style={{ textAlign: 'center', justifyContent: 'center', padding: '18px' }}><Spin size="large" /><br />Loading Movie Details...</div>);
    }
    if (error) {
        return <Alert title="Error" description={error} type="error" showIcon />;
    }
    if (!data) {
    return (<p style={{ textAlign: 'center', justifyContent: 'center', padding: '18px' }}>Movie not Found!</p>);
    }
    return(
        <div>
            {data.map((item)=>(
                <div key={item._id} className='details-content'>
                    <div className='img-cls'><img src={item.image} alt={item.name}/></div>
                    <div className='details-cls'>
                    <h2><b>Title: </b><strong>{item.title}</strong></h2>
                    <p><b>Release Date: </b>{item.releasedate}</p>
                    <p><b>Director: </b>{item.director}</p>
                    <p><b>Budget: </b>{item.budget}</p>
                    <h3><b>Price: {item.ticketprice}</b></h3>
                    <p><b>Description: </b>{item.description}</p>
                    <div className='btn-grp'>
                    <Link to='/cartdetail'><button className='cart-btn' onClick={()=>handleAddToCart(item)}>Add to cart</button></Link>
                    <button>Book Now</button>
                    </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
export default Details;