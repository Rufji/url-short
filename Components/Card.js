import React from 'react'

const features = [
  {
    title: "Brand Recognition",
    text: "Boost your brand recognition with each click. Generic links dont mean a thing.",
    icon: "/images/icon-brand-recognition.svg",
  },
  {
    title: "Detailed Records",
    text: "Gain insights into who is clicking your links. Know your audience better.",
    icon: "/images/icon-detailed-records.svg",
  },
  {
    title: "Fully Customizable",
    text: "Improve brand awareness and content discoverability through customizable links.",
    icon: "/images/icon-fully-customizable.svg",
  },
];

export default function Card() {
  return (
    <section className="relative w-[100%]  px-6 py-16 bg-gray-300">
       <div className=' mb-10'>
          <h2 class="text-3xl font-bold mt-4 text-gray-800  text-center">Advanced Statistics</h2>
          <p class="text-gray-500 mt-4  mx-auto w-1/1 text-center lg:w-1/3">
            Track how your links are performing across the web with our advanced statistics dashboard.
          </p>
        </div>
    
      {/* Connecting line: horizontal on md+, vertical on mobile */}
      <div className="absolute  left-1/2 top-0 block h-1/2 translate-y-1/2 w-2 -translate-x-1/2 bg-cyan-400 md:hidden" />
      

      <div className="relative items-center justify-center flex flex-col mb-4 gap-0 md:gap-6 md:flex-row">
        <div className="absolute inset-x-32 md:inset-x-[580px] top-1/2 hidden h-2 translate-y-1/2 bg-cyan-400 md:block" />
        {features.map((f, i) => (
          <div
            key={f.title}
            className={[
              "relative z-10 rounded-lg bg-white shadow-md mb-16",
              "w-[240px] min-h-[240px] p-2 flex flex-col lg:w-[240px]", // equal height feel
              i === 1 ? "md:mt-4 md:-mb-4" : "",
              i === 2 ? "md:mt-16 md:-mb-16" : "",
            ].join(" ")}
          >
            {/* Floating circle icon */}
            <div className="absolute hidden -top-8 left-8  h-16 w-16 items-center justify-center rounded-full bg-indigo-950 md:flex">
              <img src={f.icon} alt="" className="h-8 w-8" />
            </div>
            <div className="absolute  -top-8 left-1/2 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full bg-indigo-950 md:hidden">
              <img src={f.icon} alt="" className="h-8 w-8" />
            </div>

            <h3 className="mt-8 text-xl font-bold">{f.title}</h3>
            <p className="mt-3 text-gray-500 leading-relaxed">{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}