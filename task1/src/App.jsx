import Card from './Components/Card.jsx'
import shoe from './assets/shoe.jpg'
import watch from './assets/watch.jpeg'
import tshirt from './assets/t-shirt.jpg'
import './App.css'

function App(){
  return(
    <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', padding: '50px', backgroundColor: '#d0efff', minHeight: '60vh' }}>
    <Card
    imgId={shoe}
    desName="Puma Shoes"
    description={<p>Garnier Pure Active Micheller<br/> cleansing water. 125ml</p>}
    amount='40'
    btnColor="#e01f1c"
    priceColor="#e01f1c"
    />
    <Card 
    imgId={watch}
    desName="Smart Watch"
    description={<p>Garnier Pure Active Micheller<br/> cleansing water. 125ml</p>}
    amount='120'
    btnColor="#006B6E"
    priceColor="#006B6E"
    />
    <Card
    imgId={tshirt}
    desName="Tops for Women"
    description={<p>Garnier Pure Active Micheller<br/> cleansing water. 125ml</p>}
    amount='20'
    btnColor="#2b3ee4"
    priceColor="#2b3ee4"
    />
  </div>
  )
}
export default App
