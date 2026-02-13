import "./Inputs.css"

const Inputs = ({placeholder,type,required,name ,onChange}) => {

    const placeholderModificado =`${placeholder}...`;
    return (
        <div className='inputs' >
            <label htmlFor=""></label>
            <input 
                type={type || "text"}  
                required ={required}  
                placeholder={placeholderModificado} 
                name={name}
                onChange={onChange}
            />
        
        </div>
    )
}

export default Inputs