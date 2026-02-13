
import Inputs from '../Inputs/Inputs'
import Boton from '../Boton/Boton'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

    const [formData,setFormData]=useState({
        usuario:"",
        contraseña:"",
    })

    const [error,setError] =useState("")
    const navigate = useNavigate();

const handleChange = (e) =>{
    const {name,value} = e.target;
    setFormData({
        ...formData,
        [name]: value,
    })
}


    const handleSubmit =(e) =>{
        e.preventDefault();
        const usuarioRegistrado = JSON.parse(localStorage.getItem("usuarios"))
        if(!usuarioRegistrado){
            setError("No hay ningún usuario regisatrado.")
            return;
        }


        if(formData.usuario !== usuarioRegistrado.usuario || 
            formData.contraseña !== usuarioRegistrado.contraseña
        ){
            setError("Usuario o Contraseña incorrectos.")
            return;
        }

        setError("");
        
        console.log("Datos del formulario",formData)
        alert("Inicio de sesión exitoso")

        navigate("/welcome",{state:{usuario:formData.usuario}})
    }
    return (
    <section className='register' >
            <form onSubmit={handleSubmit}>
                <h3>Inicio de Sesión</h3>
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
                
                    
                {error && <p className='Error-message' >{error}</p>}

                    <Boton type="submit">Iniciar Sesión</Boton>

                    <p>¿No tienes cuenta? <Link to="/">Registrarse</Link> </p>
            </form>    
    </section>
    )
}

export default Login