import { useLocation, useNavigate } from "react-router-dom"
import Boton from "../Boton/Boton"
import "./Welcome.css"

const Welcome = () => {
    const location = useLocation();
        const {usuario} =location.state || {};
        const navigate = useNavigate();

        const handleLogout =() => {
            localStorage.setItem("usuarioActivo","false");
            navigate("/login")
        }
    return (
        <section className="welcome" >
            <nav>
                <h3>Bienvenidos {usuario} </h3>
                <Boton  onClick={handleLogout} >Cerrar Sesión</Boton>
            </nav>
            <div className="container">

            </div>
        </section>
    )
}

export default Welcome