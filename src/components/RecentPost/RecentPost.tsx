import Link from 'next/link'
import React from 'react'

const RecentPost = () => {
    return (
        <div className='bg-[#EDF7FA] text-[#21243D] px-36 py-2 pb-8'>
            <div className='flex justify-between py-5'>
                <div className='text-xl '>Recent Posts</div>
                <Link href={"/blogs"} className='text-base text-[#00A8CC] font-medium'>View all</Link>
            </div>
            <div className='grid grid-cols-2 gap-5 '>
                <div className='bg-white h-[295px] rounded-[4px] p-8'>
                    <h1 className="text-3xl font-bold mb-2 ">Making a design system from scratch</h1>
                    <div className='flex pt-6'>
                        <p className=" mb-4 pr-8">12 Feb 2020</p>

                        <p className=" mb-4 pl-8">
                          Design, Pattern
                        </p>
                    </div>
                    <p className="pt-2">
                        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat
                        duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                    </p>
                </div>
                <div className='bg-white h-[295px] rounded-[4px] p-8'>
                    <h1 className="text-3xl font-bold mb-2">Creating pixel perfect icons in figma 2024</h1>
                    <div className='flex pt-6'>
                        <p className=" mb-4 pr-8">12 Feb 2020</p>

                        <p className=" mb-4 pl-8">
                          Design, Pattern
                        </p>
                    </div>
                    <p className="pt-2">
                        Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat
                        duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default RecentPost