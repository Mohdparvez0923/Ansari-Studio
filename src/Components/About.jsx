import kitchen from '../assets/images/kitchen.jpg'

const About = () => {
    return (
        
        <div
    className="
        w-full
        min-h-[90vh]
        flex flex-col
        sm:flex-row
        gap-2
        border
        overflow-hidden
        transition-all
        duration-500
        ease-in-out
    "
>

    {/* -------------------------- FIRST HALF -------------------------- */}
    <div
        className="
            w-full
            sm:w-1/2
            min-h-[90vh]
            flex flex-col
            gap-2
            p-2
            border
            border-gray-800
            overflow-hidden
            transition-all
            duration-500
            ease-in-out
        "
    >

        {/* TEXT — 30% */}
        <div
            className="
                w-full
                h-[30%]
                border
                border-gray-800
                transition-all
                duration-500
                ease-in-out
                flex flex-col justify-center items-center
            "
        >
            {/* TEXT */}
            <h1 className='text-2xl'>About</h1>
            <div className="text-3xl flex flex-col items-center ">
                    <h1 className="font-semibold leading-none">
                        ANSARI STUDIO
                    </h1>

                    <h2 className="font-light text-sm max-sm:text-xs -ml-2.5 leading-none -mt-0.5 text-[#6B6860]">
                        INTERIOR DESIGN
                    </h2>
                </div>
        </div>

        {/* IMAGE — 70% */}
        <div
            className="
                w-full
                h-[70%]
                border
                border-green-800
                overflow-hidden
            "
        >
            {/* <img
                src={kitchen}
                alt=""
                className="
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-700
                    ease-in-out
                    hover:scale-105
                "
            /> */}
        </div>

    </div>


    {/* -------------------------- SECOND HALF ------------------------- */}
    <div
        className="
            w-full
            sm:w-1/2
            min-h-[90vh]
            flex flex-col
            gap-2
            p-2
            border
            border-gray-800
            overflow-hidden
            transition-all
            duration-500
            ease-in-out
        "
    >

        {/* IMAGE — 60% */}
        <div
            className="
                w-full
                h-[60%]
                border
                border-green-800
                overflow-hidden
            "
        >
            {/* <img
                src={room}
                alt=""
                className="
                    w-full
                    h-full
                    object-cover
                    transition-transform
                    duration-700
                    ease-in-out
                    hover:scale-105
                "
            /> */}
        </div>

        {/* TEXT — 40% */}
        <div
            className="
                w-full
                h-[40%]
                border
                border-gray-800
                transition-all
                duration-500
                ease-in-out
            "
        >
            {/* TEXT */}
        </div>

    </div>

</div>
            
    )
}

export default About