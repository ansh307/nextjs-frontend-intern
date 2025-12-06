import React from 'react'

const Hero = () => {
    return (
        <section className="hero h-[92vh]  py-16">
            <div className=" px-36 mt-36 grid grid-cols-3">
                <div className="col-span-2  pr-8 mr-8">
                    <h1 className="text-5xl font-bold text-[#21243D]">Hi, I am John</h1>
                    <p className="text-5xl font-bold text-[#21243D] mt-2">Creative Technologist</p>
                    <p className="text-[#21243D] mt-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ac justo vel libero tincidunt fermentum. Nullam euismod, nunc nec aliquet tincidunt, urna libero dignissim elit, vel lacinia justo arcu auctor nunc.</p>
                    <a href="#" className="bg-[#FF6464] text-white px-6 py-2 rounded-sm mt-8 inline-block hover:bg-[#FF6464]/70">Download Resume</a>
                </div>
                <div className=" col-span-1 mx-auto ">
                    {/* placeholder image */}
                    <div className="w-60 h-60 bg-gray-300 rounded-full"></div>
                </div>
            </div>
        </section>
    )
}

export default Hero 