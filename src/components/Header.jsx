import logo from "../images/Logo.png";

function Header() {
    return (
        <>
            <div className="flex justify-between p-10 bg-[#043873] cont">
                <img src={logo} alt="Logo" className="text-white" />
                <div className="flex gap-10">
                    <div className="flex">
                        <ul className="flex items-center justify-center gap-5">
                        <li className="text-xl text-white">Products</li>
                        <i class='bx bx-chevron-down text-white'></i>
                        <li className="text-xl text-white">Solutions</li>
                        <i class='bx bx-chevron-down text-white'></i>
                        <li className="text-xl text-white">Resources</li>
                        <i class='bx bx-chevron-down text-white'></i>
                        <li className="text-xl text-white">Priceng</li>
                         <i class='bx bx-chevron-down text-white'></i>
                    </ul>
                    </div>
                    <div className="flex gap-4 ">
                        <button className="text-xl text-black bg-[#FFE492] px-4 py-2 rounded">Login</button>
                        <div className="flex items-center gap-3">
                             <button className="text-xl text-white bg-[#4F9CF9] px-4 py-2 rounded flex items-center gap-3">Try whitepace free<i class='bx bx-right-arrow-alt text-xl text-white' ></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header   