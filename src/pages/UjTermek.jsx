import { useNavigate } from "react-router-dom";
import './frontend.css'

export const UjTermek = () => {

    const navigate = useNavigate();
    return (
       <div className="p-5 content bg-whitesmoke text-center">
            <h2>New Product felvitele</h2>
            <form
            onSubmit={(event) => {

            event.persist();
            event.preventDefault();
            fetch(`http://localhost:5198/api/Products`, {
                method: "POST",

                headers: {
                    'Content-Type': 'application/json',
                },


                body: JSON.stringify({
                    name: event.target.elements.name.value,
                    price: event.target.elements.price.value,
                }),
            })

            .then(() =>
            {
                navigate("/Termekek");
            })
            .catch(console.log);
            }}>
            <div className="form-group row pb-3">
                <label className="col-sm-3 col-form-label">Product név:</label>
                <div className="col-sm-9">
                <input type="text" name="name" className="form-control" />
                </div>
            </div>
            <div className="form-group row pb-3">
                <label className="col-sm-3 col-form-label">Product ára:</label>
                <div className="col-sm-9">
                <input type="text" name="price" className="form-control" />
                </div>
            </div>
            <button type="submit" className="btn btn-success">
                Küldés
            </button> &nbsp;&nbsp;&nbsp; <button type="reset" className="btn btn-danger">
                Mégsem
            </button>
            </form>
        </div>
    );
}
