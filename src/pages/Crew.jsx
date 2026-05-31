import React, { useState } from 'react';
import data from '../data/data.json';
import crew1 from '/crew/image-douglas-hurley.png'
import crew2 from '/crew/image-victor-glover.png'
import crew3 from '/crew/image-anousheh-ansari.png'
import crew4 from '/crew/image-mark-shuttleworth.png'

export default function Crew() {
  const [activeIndex, setActiveIndex] = useState(0);
  const crew = data.crew[activeIndex];

  const images = [crew1, crew2, crew3, crew4]
  
  
  return (
    <section className="crew w-full h-screen bg-cover bg-center py-4 px-4
     bg-[url('/crew/background-crew-mobile.jpg')]
    md:bg-[url('/crew/background-crew-tablet.jpg')]
    lg:bg-[url('/crew/background-crew-desktop.jpg')]">
        <div className="content w-full h-full flex flex-col 
        items-start justify-center mt-8 md:mt-12 ">
           
       <h1 className="text-lg ml-8  tracking-widest font-medium uppercase
            md:text-xl text-amber-50">
          <span className="font-bold text-xl mr-2 md:text-2xl">02</span>
          Meet your crew
        </h1>
      <div className="crew-content flex flex-col items-center
       md:flex-col-reverse md:px-16 lg:flex-row-reverse">
        
        <div className="hero w-65 h-65 my-2 md:w-80 md:h-80 lg:w-1/2
        lg:h-110 ">
        <img  
                    src={images[activeIndex]}
                    alt={crew.name}
                    className="w-full h-full"
                />
      </div>
          <div className=" context flex flex-col items-center md:flex-col-reverse
          lg:w-7/8  text-justify mx-6">
                <div className="flex gap-8 my-2">
          {data.crew.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full cursor-pointer
                 ${
                activeIndex === index
                  ? "bg-white"
                  : "bg-gray-500 opacity-50"
              }`}
            />
          ))}
        </div>
        <div className="crew-info flex flex-col items-center text-center
           gap-1 md:gap-0 ">
          <h2 className="text-lg text-gray-300 font-semibold
           uppercase  tracking-widest">{crew.role}</h2>
          <p className="text-2xl md:text-2xl uppercase text-gray-100 
           font-medium tracking-widest">{crew.name}</p>
          <p className="text-lg text-gray-200 font-medium 
          tracking-wider lg:leading-normal">{crew.bio}</p>
        </div>
          </div>
      </div>
        </div>
    </section>
  )
}