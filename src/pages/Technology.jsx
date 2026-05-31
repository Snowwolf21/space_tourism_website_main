
 import React, { useState } from 'react';
 import data from '../data/data.json' 
import vehicle from '/technology/image-launch-vehicle-portrait.jpg'
import capsule from '/technology/image-space-capsule-portrait.jpg'
import spaceport from '/technology/image-spaceport-portrait.jpg'

export default function Technology() {
    const [activeIndex, setActiveIndex] = useState(0);
    const technology = data.technology[activeIndex];

    const images = [vehicle, capsule, spaceport]
  
    return (
      // Technology Page

        <section className="technology w-full h-screen  p-4 md:p-6 lg:p-0 lg:pt-8 lg:pl-16
        bg-[url('/technology/background-technology-mobile.jpg')]
        md:bg-[url('/technology/background-technology-tablet.jpg')]
        lg:bg-[url('/technology/background-technology-desktop.jpg')] bg-cover 
        bg-center "> 
               
            <div className="content flex flex-col mt-16 md:mt-24 mx-6 md:mx-8 lg:mx-0 gap-4
            text-white">
                 <h1 className="text-xl  tracking-widest font-medium uppercase">
                    <span className="font-bold text-2xl text-gray-300 mr-2">03</span>
                    Space launch 101   
                </h1> 
            <div className='flex flex-col-reverse lg:flex-row items-center gap-4 md:gap-6 lg:gap-12'>
              <div className="technology-content flex flex-col lg:flex-row items-center
               justify-center gap-4 lg:gap-8 lg:basis-1/2 "> 
              
                <div className="flex lg:flex-col gap-6 md:gap-8 lg: ">
                    {data.technology.map((technology, index) => (
                      <button
                        key={index}
                        onClick={() => setActiveIndex(index)}
                        className={`w-8 h-8 md:w-10 md:h-10 lg:w-14 lg:h-14 rounded-full cursor-pointer
                          text-center text-lg font-bold ${
                          activeIndex === index
                            ? "bg-white text-amber-700"
                            : "bg-gray-500 opacity-50"
                        }`}>{index + 1}</button>
                    ))}
               </div>
                <div className="technology-info flex flex-col gap-4 text-center tracking-widest lg:text-left">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold uppercase">{technology.name}</h2>
                    <p className="text-lg md:text-xl lg:text-lg  leading-relaxed max-w-md">{technology.description}</p>
                </div>
             </div>
                 <div className="hero w-full h-60 lg:h-100 lg:basis-1/2">
                <img src={images[activeIndex]} 
                alt={technology.name}

                className='w-full h-full object-fit rounded-sm' />
               </div>
         
            </div>
            </div>
        </section>
    )
}