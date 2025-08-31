import { useState } from "react";
import "../style/Product.css";
import Adding_a_ball from "./Adding_a_ball.tsx"
import Download_a_Ball from "./Adding_a_ball.tsx"
// import Cards from "./cards.tsx"
export default function Product() {
  const [Meniger, SetMeniger] = useState<{Vanilla:number,Chocolate:number,Strawberry:number,Ice_Cream_Cup:number}>({
    Vanilla: 10,
    Chocolate: 10,
    Strawberry: 10,
    Ice_Cream_Cup: 10,
  });
  const [Product, SetProduct] = useState<{Vanilla:number,Chocolate:number,Strawberry:number,Ice_Cream_Cup:number}>({
    Vanilla: 0,
    Chocolate: 0,
    Strawberry: 0,
    Ice_Cream_Cup: 0,
  });
  return (
    <div id="cards" style={{ textAlign: "center" }}>
      {Object.entries(Product).map(([key, value]) => (
        <div key={key} className="card">
          <div id="key">{key}</div>
          <div id="value">{value}</div>
          <div id="buttons">

            {/* <Cards/> */}
            {/* <Adding_a_ball/>
            <Download_a_Ball/>/ */}
            <div>
              <button
                onClick={() => {
                  if (Meniger[key] > 0) {
                    SetProduct({ ...Product, [key]: value + 1 });
                    Meniger[key] -= 1;
                  }
                }}
              >
                Adding a ball
              </button>
            </div>

            <div>
              <button
                onClick={() => {
                  SetProduct({ ...Product, [key]: value > 0 ? value - 1 : 0 });
                  if (value > 0) {
                    Meniger[key] += 1;
                  }
                }}
              >
                Download a Ball
              </button>
            </div>
          </div>
        </div>
      ))}
      <div id="client" className="card">
        client
        <div>
          {" "}
          {Object.entries(Product).map(([key, value]) => (
            <p key={key}>
              {key}: {value}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
