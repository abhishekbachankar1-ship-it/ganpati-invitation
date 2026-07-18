export default function Schedule() {
  const events = [
    {
      icon: "🪔",
      title: "गणेश स्थापना",
      date: "१४ सप्टेंबर २०२६",
      time: "सकाळी १०:०० वा.",
    },
    {
      icon: "🙏",
      title: "आरती",
      date: "दररोज",
      time: "सकाळी १०:०० वा.\nसायंकाळी ८:०० वा.",
    },
    {
      icon: "📿",
      title: "अथर्वशीर्ष",
      date: "दररोज",
      time: "सायंकाळी ७:०० वा.",
    },
    {
      icon: "🌊",
      title: "विसर्जन",
      date: "१८ सप्टेंबर २०२६",
      time: "दुपारी ३:०० वा.",
    },
  ];

  return (
    <section className="py-24 px-6">


      <h2 className="text-center text-6xl font-bold text-yellow-300 mt-2">
        आयोजन
      </h2>

      <div className="w-24 h-1 bg-yellow-400 mx-auto rounded-full mt-4 mb-14"></div>

      <div className="max-w-4xl mx-auto bg-[#fff8ef] rounded-[40px] border-4 border-yellow-300 shadow-2xl overflow-hidden">

        {events.map((event, index) => (
          <div key={index}>

            <div className="flex items-center gap-8 px-8 py-8 hover:bg-yellow-50 transition">

              <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center text-4xl shadow-lg flex-shrink-0">
                {event.icon}
              </div>

              <div className="flex-1">

                <h3 className="text-3xl font-bold text-[#5c2c16]">
                  {event.title}
                </h3>

                <p className="text-yellow-700 text-xl mt-2">
                  📅 {event.date}
                </p>

                <p className="text-gray-700 text-lg whitespace-pre-line mt-2">
                  🕘 {event.time}
                </p>

              </div>

            </div>

            {index !== events.length - 1 && (
              <div className="mx-8 border-b-2 border-dashed border-yellow-300"></div>
            )}

          </div>
        ))}

      </div>

    </section>
  );
}