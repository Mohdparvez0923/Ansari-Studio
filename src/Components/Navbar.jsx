import { Container } from "react-bootstrap";

const Navbar = () => {

    const NavLinks = [
        {
            id: 1,
            title: "About",
            link: "#"
        },
        {
            id: 2,
            title: "Services",
            link: "#"
        },
        {
            id: 3,
            title: "Projects",
            link: "#"
        },
        {
            id: 4,
            title: "Contact",
            link: "#"
        }
    ]
    return (
        <Container>
            <div className="flex py-4 px-2 justify-between items-center">
                {/*=======================log0 section ============ */}
                <div className=" w-50 text-xl flex flex-col items-center  ">
                    <h1 className="font-semibold leading-none">
                        ANSARI STUDIO
                    </h1>

                    <h2 className="font-light text-sm max-sm:text-xs -ml-2.5 leading-none -mt-0.5 text-[#6B6860]">
                        INTERIOR DESIGN
                    </h2>
                </div>

                {/*=======================navigations  section===========  */}
                <div className="hidden sm:block">
                    {NavLinks.map((link) => {
                        return (
                            <a
                                key={link.id}
                                href={link.link}
                                className="mx-4 text-lg"
                            >
                                {link.title}
                            </a>
                        )
                    })}
                </div>

                {/* ======================button section ================== */}
                <div>
                    <button className="text-sm mr-2 lg:text-base border-2 border-black px-3 py-1 shadow-[5px_5px_0px_0px]">
                        Get a Quote
                    </button>
                </div>
            </div>
        </Container>

    );
};

export default Navbar;