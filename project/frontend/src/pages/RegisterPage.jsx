import Nlogo from "../components/Nlogo.jsx";
import Registerstr from "../components/Registerstr.jsx";
import "antd/dist/reset.css";
import { Link } from "react-router-dom";



function RegisterPage() {

  return (
    <div
        style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
      }}
    >
        <Nlogo/>
        <Registerstr/>
    </div>
  )
}

export default RegisterPage
