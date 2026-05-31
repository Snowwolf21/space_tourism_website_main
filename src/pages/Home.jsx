import { Link } from 'react-router-dom'



export default function Home() {
  
    return (
       <section className="home  bg-cover bg-center h-screen flex items-center 
       bg-[url('/home/background-home-mobile.jpg')]
        md:bg-[url('/home/background-home-tablet.jpg')]
        lg:bg-[url('/home/background-home-desktop.jpg')] lg:justify-center
        text-amber-50"
       
        >
                <div className="home-text flex flex-col items-center space-y-8 mt-16 
                md:mt-24 lg:mt-32 lg:flex-row lg:justify-between lg:mx-24 lg:px-12">
                       <div className="home-content flex flex-col items-center text-amber-50 w-full lg:w-1/2">
            <h1 className="text-2xl  tracking-widest font-medium uppercase ">So, you want to travel to
            <span className="block text-6xl my-8 font-light text-center md:text-7xl lg:text-left
            lg:text-9xl tracking-widest italic">Space </span>
            </h1>
            <p className="text-lg/normal  md:text-xl text-gray-200 text-center font-medium tracking-widest md:px-24  
            lg:text-left lg:px-0">Let’s face it, if you want to go to space, 
                you might as well genuinely go to outer space and not hover kind of on the edge of it.
                 Well sit back, and relax because we’ll give you a truly out of this world experience!</p>
        </div>
      
             <Link to="/destination" className={`flex items-center justify-center bg-gray-200 text-gray-700 text-xl  rounded-full w-40 h-40 
             font-medium uppercase tracking-widest hover:bg-gray-300 hover:scale-110 transition-all duration-300 cursor-pointer
             lg:w-44 lg:h-44 lg:text-2xl`}>
                Explore 
             </Link>
                </div>
       </section>
    )
}