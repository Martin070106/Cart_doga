import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './frontend.css'

const ListaKomponens = ({ elemek }) => (

  <div>
    {Object.values(elemek).map((elem, index) => (
     <div className="card" style={{width:"400px"}} key={index}>
  <div className="card-body">
    <h4 className="card-title">Id: {elem.cartItemId}</h4>
    <h4 className="card-title">Costumer neve: {elem.customerName}</h4>
    <h4 className="card-title">Product neve: {elem.productName}</h4>
    <h4 className="card-title">Product ára: {elem.price}</h4>
    <h4 className="card-title">Product mennyisége: {elem.quantity}</h4>
    <h4 className="card-title">Total: {elem.total}</h4>
  </div>
</div>
      
    ))}
    </div>
);
export const Kosarak=()=> {
  const [adatok, setAdatok] = useState({});

  useEffect(() => {
    fetch('http://localhost:5198/api/cart')
    .then(res => res.json())
    .then((tartalom) => setAdatok(tartalom));
  }, [])

  return (
    
      <div className="row m-5 p-5 border">
        <ListaKomponens elemek={adatok} />
      </div>
  )
}