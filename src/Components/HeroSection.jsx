import { Container } from "react-bootstrap"
import room1 from '../assets/images/room1.jpg'


const HeroSection =()=>{    
    return(
        <Container>
            <div className="grid grid-cols-1 md:grid-cols-2">
                {/* ========text section =============== */}
                <div className="flex h-112 px-10 flex-col justify-center items-center">
                    <h1 className="text-3xl font-semibold md:text-3xl lg:text-5xl"> MODERN DESIGN</h1>
                    <h1 className="text-xl italic font-light">&</h1>
                    <h1 className="text-3xl font-semibold md:text-3xl lg:text-5xl"> TIMELESS RESTORATION</h1>

                    <p className="text-lg italic text-gray-500 font-light pt-10 w-80 text-center">Creating beautiful spaces with thoughtful design, refined craftsmanship, and restoring what you already love.</p>
                    
                    <div className="space-x-4 mt-10">
                        <button className="text-sm  lg:text-base border-2 border-black bg-black text-white px-3 py-1 shadow-[5px_5px_0px_0px_gray]">
                        GET STARTED
                    </button>
                        <button className="text-sm  lg:text-base border-2 border-black px-3 py-1 shadow-[5px_5px_0px_0px]">
                        CONTACT US
                    </button>

                    </div>
                </div>

                {/* ==========image section============== */}
                <div className="h-112">
                    <img src={room1} alt=""  className=" w-full h-full object-cover "/>
                </div>
            </div>
        </Container>
    )
}
export default HeroSection