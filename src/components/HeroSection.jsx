import mountain from "../images/vecteezy_scenic-mountain-landscape-with-winding-trail-through-meadow_58272196.png";

function HeroSection() {
    return (
        <>
            <div className="flex justify-around p-50 items-center bg-[#043873] cont">
                <div className="flex flex-col items-start justify-start gap-30">
                    <h1 className="font-black text-6xl text-white">Get More Done with whitepace</h1>
                    <p className="text-3xl text-white">Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks</p>
                    <button className="text-white bg-[#4F9CF9] py-2 px-4 rounded text-xl">Try Whitepace free <i class='bx bx-right-arrow-alt text-xl text-white' ></i></button>
                </div>
                <div className="">
                    <img src={mountain} alt="mountain" className="w-300" />
                </div>
            </div>
        </>
    )
}

export default HeroSection