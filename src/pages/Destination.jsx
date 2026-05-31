import React, {useState}  from "react";
import data from "../data/data.json"
import moon from "/destination/image-moon.png"
import mars from "/destination/image-mars.png"
import europa from "/destination/image-europa.png"
import titan from "/destination/image-titan.png"


 
export default function Destination() {
    const [value, setValue] = useState(0);
    const destinations = data.destinations[value];

        const images = {
    moon,
    mars,
    europa,
    titan
}

    
    return (
        <section className="destination w-full h-full bg-cover bg-center flex flex-col justify-center 
                    bg-[url('/destination/background-destination-mobile.jpg')]
                    md:bg-[url('/destination/background-destination-tablet.jpg')] 
                    lg:bg-[url('/destination/background-destination-desktop.jpg')]" >
             
            <div className="destination-container h-full md:h-screen md:mt-8 flex flex-col 
            justify-center md:px-8">
                <h1 className="text-lg tracking-widest font-medium uppercase
              text-gray-300 mt-20 ml-16 mb-4 md:mt-18">
                    <span className="font-bold text-2xl mr-2">01</span> 
                    Pick your destination
                </h1>
                <div className="destination-info w-full flex flex-col  justify-center 
                lg:flex-row lg:my-8 ">
                    <div className="image-box flex-1 flex items-center justify-center space-y-4">
                        <img
                        src={images[destinations.name.toLowerCase()]}
                    alt={destinations.name}
                        className="w-40 h-40 md:w-60 md:h-60  lg:w-90 lg:h-90"
                    />
                    </div> 
                    <div className="destination-text flex-1 flex flex-col  items-center lg:items-start">
                        <div className="flex gap-12 mb-2  text-lg font-medium uppercase tracking-widest md:gap-10">
                    {data.destinations.map((item, index) => ( 
                        <button
                            key={item.name}
                            onClick={() => setValue(index)}
                            className={`uppercase border-b-2 text-gray-400 cursor-pointer
                            ${value === index ? "border-white" : "border-transparent"}`}
                        >
                            {item.name}
                        </button>
                    ))}
                </div>
                    <div className="info px-10 md:px-12 flex flex-col items-center gap-4
                    lg:items-start lg:px-0">
                        <h4 className="text-5xl font-semibold uppercase tracking-wider 
                        text-white  lg:text-5xl">{destinations.name}</h4>
                        <p className="text-md leading-relaxed  md:text-lg text-gray-200 mb-2 
                        font-medium">{destinations.description}</p> 
                        <div className="destination-stats flex flex-col items-center justify-center gap-2
                        md:flex-row md:justify-center lg:justify-start md:gap-12">  
                            <div className="distance flex flex-col items-center justify-center">
                                <p className="text-sm font-medium tracking-wider uppercase text-gray-300">Avg. Distance</p>
                                <p className="text-2xl font-semibold uppercase text-white">{destinations.distance}</p>
                            </div>
                            <div className="travel-time flex flex-col items-center justify-center">
                                <p className="text-sm font-medium tracking-widest uppercase text-gray-300">Est. Travel Time</p>
                                <p className="text-2xl tracking-widest font-semibold uppercase text-white">{destinations.travel}</p>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </div>    
        </section>
    )
}