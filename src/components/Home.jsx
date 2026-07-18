import bg from "../assets/background.jpeg";
import ganpati from "../assets/ganpati.png";

export default function Home() {
  return (
  <>
    {/* Home Section */}
    <section className="relative min-h-screen flex items-center justify-center">

      {/* Dark Overlay */}
      <div className="absolute inset-0"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">

        {/* Top Text */}
        <h4 className="mt-6 text-white text-lg md:text-2xl leading-9 max-w-2xl">
          ||श्री गणेशाय नमः||
        </h4>



        <h4
          className="mt-6 text-white text-lg md:text-2xl leading-9 max-w-2xl"
        >
          गणेश चतुर्थी उत्सवामध्ये तुमच्या कृपायुक्त उपस्थितीचे स्वागत करीत आहोत.
        </h4>

        {/* Golden Frame */}
        <div className="relative flex justify-center mt-8">

          <div
            className="relative w-[330px] h-[500px]
            border-[4px] border-yellow-400
            rounded-t-[180px] rounded-b-[30px]
            shadow-[0_0_30px_rgba(255,215,0,0.7)]"
          >

            <div className="absolute inset-3 border-2 border-yellow-300 rounded-t-[170px] rounded-b-[25px]"></div>

            <img
              src={ganpati}
              alt="Ganpati"
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] drop-shadow-[0_0_30px_gold]"
            />

          </div>

        </div>

        {/* Invitation */}
        <p className="mt-6 text-white text-lg md:text-2xl leading-9 max-w-2xl">
          आपणास कळविण्यात आनंद होत आहे की दरवर्षी प्रमाणे यंदाही आमच्या घरी श्री गणेश चतुर्थी निमित्त आपल्या लाडक्या गणरायाचे आगमन होत आहे
          <br/> तरी आपणास सहकुटुंब सहपरिवार उपस्थित राहून लाडक्या बाप्पाच्या दर्शनाचा लाभ घ्यावा.
          
        </p>

        {/* Scroll Down */}
        <div className="mt-2 animate-bounce text-white text-4xl">
          ↓
        </div>

      </div>

    </section>

    {/* Invitation Section */}
    <section className="py-20 px-6 text-center">

    </section>
  </>
);

} 