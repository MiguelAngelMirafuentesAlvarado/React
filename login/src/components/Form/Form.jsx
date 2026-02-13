import { useState } from "react"
import Boton from "../Boton/Boton"
import Inputs from "../Inputs/Inputs"
import "./Form.css"
import { Link, useNavigate } from "react-router-dom"

const Form = () => {

const [formData,setFormData]=useState({
    nombre:"",
    correo:"",
    usuario:"",
    contraseña:"",
    confirmarContraseña:""
    
})


const navigate=useNavigate();
const [error,setError] =useState("")

const handleChange = (e) =>{
    const {name,value} = e.target;
    setFormData({
        ...formData,
        [name]: value,
    })
}


    const handleSubmit =(e) =>{
        e.preventDefault();

        if(formData.contraseña !== formData.confirmarContraseña){
            setError("las contraseñas no coinciden")
            return;
        }

        setError("");

        localStorage.setItem("usuarios",JSON.stringify({
            nombre: formData.nombre,
            corre: formData.correo,
            usuario: formData.usuario,
            contraseña: formData.contraseña
        }))


        alert("registro exitoso")
        navigate("/login")
        console.log("Datos del formulario",formData)
    }
    return (
        <section className='register' >
            <form onSubmit={handleSubmit}>
                <h3>Registro</h3>
                <Inputs 
                    type="text" 
                    required 
                    placeholder="Escribe tu nombre"
                    name = "nombre"
                    onChange={handleChange}
                ></Inputs>
                <Inputs 
                    type="email"   
                    required 
                    placeholder="Escribe tu correo"
                    name ="correo"
                    onChange={handleChange}
                ></Inputs>
                <Inputs 
                    type="text" 
                    required 
                    placeholder="Ingresa tu nombre de usuario"
                    name="usuario"
                    onChange={handleChange}
                ></Inputs>
                <Inputs 
                    type="password"    
                    required 
                    placeholder="Ingresa tu contraseña"
                    name="contraseña"
                    onChange={handleChange}
                ></Inputs>
                <Inputs 
                    type="password"    
                    required 
                    placeholder="confirmar contraseña"
                    name="confirmarContraseña"
                    onChange={handleChange}
                ></Inputs>
                    
                    {error && <p className="Error-message" >{error}</p>}

                    <Boton type="submit">Registrar</Boton>

                    <p>¿Ya tienes una cuenta? <Link to="/login">Iniciar Sesión</Link> </p>
            </form>    
    </section>
    )
}

export default Form

