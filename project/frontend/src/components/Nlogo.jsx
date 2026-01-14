import nlogo from "../assets/images/nlogo.png";

function Nlogo() {

  return (
    <div
    style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
        <img src={nlogo}
             alt="Daily note"
             style={{width: 150, height:150}}
        />
        <h1 style={{
            marginTop: -30
        }}
        >Daily planer</h1>
    </div>
  )
}

export default Nlogo
