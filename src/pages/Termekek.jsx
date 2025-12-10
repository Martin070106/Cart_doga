import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './frontend.css'

const ListaKomponens = ({ elemek }) => (

  <div>
    {Object.values(elemek).map((elem, index) => (
     <div className="card" style={{width:"400px"}} key={index}>
  <div className="card-body">
    <Link to={"/Termek/" + elem.id}>Id: {elem.id}</Link>
    <h4 className="card-title">Product neve: {elem.name}</h4>
    <h4 className="card-title">Product ára: {elem.price}</h4>
  </div>
</div>
      
    ))}
    </div>
);
export const Termekek=()=> {
  const [adatok, setAdatok] = useState({});

  useEffect(() => {
    fetch('http://localhost:5198/api/Products')
    .then(res => res.json())
    .then((tartalom) => setAdatok(tartalom));
  }, [])

  return (
    
      <div className="row m-5 p-5 border">
        <ListaKomponens elemek={adatok} />
      </div>
  )
}
  