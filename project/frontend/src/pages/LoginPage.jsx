import Nlogo from "../components/Nlogo.jsx";
import Loginstr from "../components/Loginstr.jsx";
import "antd/dist/reset.css";


function LoginPage() {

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
        <Loginstr/>
    </div>
  )
}

export default LoginPage
