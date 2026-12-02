import { useEffect, useState } from 'react';
import axios from 'axios';
import {Spin,Alert} from 'antd';
import { Link } from 'react-router-dom';
import ratingData from './movie_ratings_languages.json'
import './MovieCard.css'

function MovieCard() {
  const[data,setData]=useState([]);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(null);
  const ratingmap={};
  ratingData.forEach((r)=>{ratingmap[r._id]=r;});
  useEffect(()=>{
      const fetchData=async()=>{
      try{
        const response=await axios.get('https://backend-crud-one.vercel.app/product');
        setData(response.data)
      }
      catch(err){
        setError(err.message);
      }
      finally{
        setLoading(false);
      }
    };
    fetchData();
  },[]);

  if(loading) 
    return <div style={{textAlign:'center',justifyContent:'center',padding:"18px"}}><Spin size='large'/><br/>Loading...</div>
  if(error) 
    return <Alert title="Error" description={error} type='error' showIcon/>
 
  return (
    <div className="moviecontainer">
      {data.map((item) => {
        const meta = ratingmap[item._id];
        const rating = meta?.rating || 'N/A';
        const language = meta?.language || 'N/A';
        return (
          <div key={item._id} className="movielist">
            <div className="image-wrapper">
              <Link to={`/moviedetail/${item._id}`}>
                <img src={item.image} alt={item.title || item.name} />
              </Link>
            </div>
            <h4>{item.title}</h4>
            <p> {rating} | {language}</p>
            <Link to={`/moviedetail/${item._id}`} className="page-link">
              View More...
            </Link>
          </div>
        );
      })}
    </div>
  );
}
export default MovieCard; 