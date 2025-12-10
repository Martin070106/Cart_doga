import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import './frontend.css'

const ListaKomponens = ({ elem }) => (

  <div>
     <div className="card" style={{width:"400px"}}>
    <h4 className="card-title">Id: {elem.id}</h4>
    <h4 className="card-title">Név: {elem.name}</h4>
    <Link to={"/"}><i className="bi bi-paragraph">Main page</i></Link>
  </div>
</div>
  
);

export const Termek=()=> {
    const params = useParams();
    const id = params.id;
  const [adat, setAdat] = useState({});
console.log(params.id);
  useEffect(() => {
    fetch(`http://localhost:5198/api/Products/${id}`)
    .then((res) => (res.ok? res.json() : []))
    .then((tartalom) => setAdat(tartalom));
  }, [id])

  return (
      <div className="row m-5 p-5 border">
        <ListaKomponens elem={adat} />
      </div>
  )
}
