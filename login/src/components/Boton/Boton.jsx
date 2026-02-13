import "./Boton.css"

const Boton = ({type="button",children, onClick}) => {
  return (
    <button 
      className="boton" 
      type={type}
      onClick={onClick}
    >
      {children }
    </button>
  )
}

export default Boton