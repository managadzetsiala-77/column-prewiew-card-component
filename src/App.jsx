import Card from "./components/card";

export default function App() {
  let para1 =
    "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.";
  let para2 =
    "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures. ";
  let para3 =
    "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style. ";

  return (
    <>
      <div className="lg:flex">
        <Card
          bgColor="#E28625"
          imgChange="images/img1.svg"
          h1Cange="Sedans"
          pChage={para1}
        />
        <Card
          bgColor="#006971"
          imgChange="images/img3.svg"
          h1Cange="SUVs"
          pChage={para2}
        />
        <Card
          bgColor="#004140"
          imgChange="images/img2.svg"
          h1Cange="Luxury"
          pChage={para3}
        />
      </div>
    </>
  );
}
