export default function Location() {
  
  return (
    
    <section className="py-24 px-6">

      <div className="max-w-5xl mx-auto bg-[#fff8ef] rounded-[45px] shadow-2xl p-10 md:p-16">

      <div className="text-white text-4xl mt-10 animate-bounce">
        ↓
      </div>
  
        <p className="text-center tracking-[6px] text-[#c98d33] uppercase font-semibold">
          LOCATION
        </p>

        <h2 className="text-center text-6xl font-bold text-[#5c2c16] mt-2">
          ठिकाण
        </h2>

        <div className="flex justify-center my-6">
          <div className="w-24 h-[2px] bg-[#d9a441]"></div>
        </div>

        <p className="text-center text-[#6d4b32] text-2xl leading-10 mb-12">
          गणरायाच्या आगमन सोहळ्यास
          <br />
          आपले सहर्ष स्वागत आहे
        </p>

        {/* Google Map */}
        <div className="overflow-hidden rounded-[30px] shadow-xl">

          <iframe
            title="Location"
            src="https://www.google.com/maps?q=Hukmill%20Lane%20Parel%20Mumbai&output=embed"
            width="100%"
            height="420"
            loading="lazy"
            style={{ border: 0 }}
          ></iframe>

        </div>

        <div className="text-center mt-14">

          <p className="text-2xl md:text-3xl font-semibold text-[#5c2c16] leading-relaxed">
  रूम नंबर ३०९ आमची सावली,
  <br />
  हुकमील लेन, डिलाई रोड,
  <br />
  ना. म. जोशी मार्ग,
  <br />
  लोअर परेल
</p>

          
<p className="mt-8 text-2xl text-[#6d4b32] leading-10"> 
  आदित्य बाचणकर - ७२०८२२४०४७
  <br /> 
  अभिषेक बाचणकर - ९८६७१७४९४६
</p>
        </div>

        <div className="mt-14 flex justify-center">

          <a
            href="https://maps.google.com/?q=Hukmill+Lane+Parel+Mumbai"
            target="_blank"
            rel="noreferrer"
            className="bg-[#e68b2c] hover:bg-[#d77918] transition px-16 py-5 rounded-full text-white text-2xl font-bold shadow-xl"
          >
            Open Maps
          </a>

        </div>

      </div>

    </section>
  );
}