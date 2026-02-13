import Form from "./components/Form/Form"
import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import Login from "./components/Login/Login"
import Welcome from "./components/Welcome/Welcome"

function App() {
  

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Form></Form>} ></Route>
          <Route path="/login" element={<Login></Login>} ></Route>
          <Route path="/welcome" element={<Welcome></Welcome>} ></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
