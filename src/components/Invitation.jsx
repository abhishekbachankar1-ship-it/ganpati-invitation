import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import father from "../assets/Father.png";
import mother from "../assets/Mother.png";
import brother from "../assets/Brother.png";
import me from "../assets/me.png";

export default function Invitation() {
  const family = [
    {
      image: father,
      name: "श्री. बाबुराव बाचणकर",
      
    },
    {
      image: mother,
      name: "सौ. सुजाता बाचणकर",
      
    },
    {
      image: brother,
      name: "आदित्य बाचणकर",
      
    },
    {
      image: me,
      name: "अभिषेक बाचणकर",
      
    },
  ];

  <div className="flex justify-center mt-8 mb-8">
  <div className="animate-bounce text-white text-5xl">
    ↓
  </div>
</div>
  
  return (
    
    <section className="py-24 px-6 text-center">

      {/* Time Card */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-[#fff8ee]/90 border-2 border-yellow-300 rounded-[30px] shadow-2xl p-8">

          <div className="grid grid-cols-3 gap-4">

            <div>
              <p className="text-yellow-700 text-xl">📅</p>
              <h3 className="text-2xl font-bold text-[#7a4b18]">14</h3>
              <p className="text-[#7a4b18]">सप्टेंबर २०२६</p>
            </div>

            <div className="border-x border-yellow-300">
              <p className="text-yellow-700 text-xl">🕘</p>
              <h3 className="text-2xl font-bold text-[#7a4b18]">सकाळी</h3>
              <p className="text-[#7a4b18]">९:०० वा.</p>
            </div>

            <div>
              <p className="text-yellow-700 text-xl">📍</p>
              <h3 className="text-2xl font-bold text-[#7a4b18]">मुंबई</h3>
              <p className="text-[#7a4b18]">महाराष्ट्र</p>
            </div>

          </div>

        </div>
      </div>

      <div className="flex justify-center mt-8 mb-8">
  <div className="animate-bounce text-white text-5xl">
    ↓
  </div>
</div>
    

      <h2 className="text-6xl font-bold text-yellow-300 mt-3">
        निमंत्रक
      </h2>

      <div className="mt-10 inline-block bg-[#fff8ef] rounded-[30px] px-14 py-6 border border-yellow-300 shadow-xl">
        <h3 className="text-4xl font-bold text-[#5a2b16]">
          बाचणकर परिवार
        </h3>
      </div>

      <p className="text-white max-w-3xl mx-auto leading-10 text-2xl mt-12">
        गणरायाच्या आगमनाच्या या मंगल प्रसंगी
        <br />
        आपण व आपल्या संपूर्ण परिवारा सोबत उपस्थित राहून
        <br />
        बाप्पांचे दर्शन घेऊन आमच्या आनंदात सहभागी व्हावे,
        <br />
        ही नम्र विनंती.~
      </p>

      <div className="max-w-3xl mx-auto mt-20 relative">

        <Swiper
          modules={[Navigation]}
          navigation
          loop
          className="familySlider"
        >
          {family.map((member) => (
            <SwiperSlide key={member.name}>

              <div className="relative overflow-hidden rounded-[40px] bg-[#fbf5ea] shadow-2xl">

                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[700px] object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full h-48 bg-gradient-to-t from-[#fbf5ea] via-[#fbf5ea]/70 to-transparent"></div>

              </div>

              <div className="mt-8">
                <h2 className="text-4xl font-bold text-yellow-300">
                  {member.name}
                </h2>

                <p className="text-white text-2xl mt-2">
                  {member.role}
                </p>
              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>

    </section>
  );
}