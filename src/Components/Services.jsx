import kitchen from '../assets/images/kitchen.jpg'
import hero from '../assets/images/hero.jpg'
import door from '../assets/images/door.jpg'
import room1 from '../assets/images/room1.jpg'
import scene from '../assets/images/scene.jpg'


const Services = () => {
    const Cards = [
        {
            id: 1,
            title: "INTERIOR DESIGN",
            description: "Modern and functional spaces tailored to your style.",
            image: hero,
        },
        {
            id: 2,
            title: "MODULAR KITCHENS",
            description: "Custom kitchen solutions built for your space.",
            image: kitchen,
        },
        {
            id: 3,
            title: "FURNITURE WORKS",
            description: "Custom furniture, modifications, and repairs.",
            image: room1,
        },
        {
            id: 4,
            title: "PVC & UPVC",
            description: "Doors, windows, panels, and professional installation.",
            image: door,
        },
        {
            id: 5,
            title: "REPAIR & RESTORATION",
            description: "Restore, repair, and refresh what you already love.",
            image: scene,
        },
    ];

    return (
        <div className="pt-4">

            {/* Heading */}
            <div className="text-center w-[80%] md:w-[70%] py-6 mx-auto">
                <h1 className="text-2xl md:text-4xl font-semibold py-2">
                    WHAT WE WORK WITH
                </h1>

                <p className="md:text-lg text-gray-600 italic">
                    We create, improve, and restore spaces while offering PVC and
                    UPVC doors, windows, panels, furniture, kitchen solutions,
                    and reliable installation services.
                </p>
            </div>

            {/* Cards */}
            <div className="py-10 px-6 md:px-18">
                <div className="  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full mx-auto">

                    {Cards.map((Card) => (
                        <div
                            key={Card.id}
                            className="
                                group
                                relative
                                h-60
                                overflow-hidden
                                border-2 border-black
                                shadow-[5px_5px_0px_0px_#000]
                                transition-all duration-300
                                hover:translate-x-1
                                hover:translate-y-1
                                hover:shadow-[2px_2px_0px_0px_#000]
                            "
                        >

                            {/* Image */}
                            <img
                                src={Card.image}
                                alt={Card.title}
                                className="
                                    absolute inset-0
                                    w-full h-full
                                    object-cover
                                    transition-all duration-500
                                    group-hover:scale-110
                                
                                "
                            />

                            {/* Dark overlay */}
                            <div
                                className="
                                    absolute inset-0
                                    bg-black/10
                                    transition-all duration-500
                                    group-hover:bg-black/60
                                "
                            />

                            {/* Number */}
                            <span
                                className="
                                    absolute top-4 left-4
                                    z-10
                                    text-sm font-medium
                                    tracking-widest
                                    text-white
                                    transition-opacity duration-300
                                    group-hover:opacity-0
                                "
                            >
                                0{Card.id}
                            </span>

                            {/* Initial title */}
                            <h3
                                className="
                                    absolute
                                    bottom-5 left-5
                                    z-10
                                    text-xl
                                    font-semibold
                                    text-white
                                    transition-all duration-300
                                    group-hover:opacity-0
                                    group-hover:translate-y-3
                                "
                            >
                                {Card.title}
                            </h3>

                            {/* Hover Content */}
                            <div
                                className="
                                    absolute inset-0
                                    z-20
                                    flex flex-col
                                    justify-center                                   
                                    px-6
                                    text-white
                                    opacity-0
                                    translate-y-4
                                    transition-all duration-400
                                    group-hover:opacity-100
                                    group-hover:translate-y-0
                                "
                            >
                                <span className="text-sm tracking-[0.3em] mb-3 text-gray-300">
                                    0{Card.id}
                                </span>

                                <h3 className="text-2xl font-semibold">
                                    {Card.title}
                                </h3>

                                <p className="mt-3 text-sm leading-relaxed text-gray-200">
                                    {Card.description}
                                </p>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </div>
    );
};

export default Services;