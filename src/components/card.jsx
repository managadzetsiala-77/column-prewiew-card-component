export default function Card({ bgColor, imgChange, h1Cange, pChage }) {
  return (
    <>
      <div
        style={{ backgroundColor: bgColor }}
        className="w-77 h-125  rounded-tr-lg rounded-br-lg flex flex-col items-center p-12"
      >
        <img src={imgChange} alt="" />
        <h1 className="justify-start text-zinc-100 text-4xl font-bold font-['Big_Shoulders_Display'] uppercase mt-9 mb-6">
       {h1Cange}
        </h1>
        <p className="w-52 opacity-75 justify-start text-white text-base font-normal font-['Lexend_Deca'] leading-6">
          {pChage}
        </p>
        <button style={{color: bgColor}} className="w-36 h-12 bg-zinc-100 rounded-3xl justify-start  text-base font-normal font-['Lexend_Deca'] leading-6 mt-21">
          Learn More
        </button>
      </div>
    </>
  );
}
