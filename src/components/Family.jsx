import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import father from "../assets/Father.png";
import mother from "../assets/Mother.png";
import brother from "../assets/Brother.png";
import me from "../assets/me.png";

const family = [
  {
    image: father,
    name: "श्री. बाबुराव बचणकर",
    role: "यजमान",
  },
  {
    image: mother,
    name: "सौ. सुजाता बचणकर",
    role: "यजमानीण",
  },
  {
    image: brother,
    name: "आदित्य बचणकर",
    role: "परिवार",
  },
  {
    image: me,
    name: "अभिषेक बचणकर",
    role: "परिवार",
  },
];

export default function Family() {
  return (
    <section className="py-20 px-5">

      <h2 className="text-5xl font-bold text-yellow-300 text-center mb-12">
        आमच्या परिवाराकडून निमंत्रण
      </h2>

      <Swiper
        modules={[Navigation]}
        navigation
        loop
        className="max-w-4xl mx-auto"
      >
        {family.map((member) => (
          <SwiperSlide key={member.name}>

            <div className="relative max-w-[900px] mx-auto">

              <div className="bg-[#fbf5ea] rounded-[40px] overflow-hidden shadow-2xl">

                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[720px] object-cover"
                />

                <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#fbf5ea] to-transparent"></div>

              </div>

              <div className="mt-6 text-center">
                <h2 className="text-4xl font-bold text-yellow-300">
                  {member.name}
                </h2>

                <p className="text-white text-xl mt-2">
                  {member.role}
                </p>
              </div>

            </div>

          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}