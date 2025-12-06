import React from 'react'
import Divider from '@mui/material/Divider';

const FeaturedWorks = () => {
    return (
        <div className='px-36 my-10 text-[#21243D]'>
            <p className='pt-8 pb-6 text-xl'>Featured Works</p>
            <div className='flex flex-col gap-5'>
                <div className='grid grid-cols-8 py-8'>
                    <div className='col-span-2 bg-gray-100 rounded-lg h-44 mr-4 '>
                        image
                    </div>
                    <div className='col-span-5'>
                        <div className="">
                            <h1 className="text-2xl font-bold">Designing Dashboards</h1>
                            <div className='flex items-center gap-4 py-4'>
                                <div className="bg-[#142850] text-white px-3 py-[2px] rounded-full ">2020</div>
                                <span className="py-[2px]">Dashboard</span>
                            </div>
                            <p className="mt-2 ">
                                Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat
                                duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                            </p>
                        </div>
                    </div>
                </div>

                <Divider />

                <div className='grid grid-cols-8 py-8'>
                    <div className='col-span-2 bg-gray-100 rounded-lg h-44 mr-4 '>
                        image
                    </div>
                    <div className='col-span-5'>
                        <div className="">
                            <h1 className="text-2xl font-bold">Designing Dashboards</h1>
                            <div className='flex items-center gap-4 py-4'>
                                <div className="bg-[#142850] text-white px-3 py-[2px] rounded-full ">2020</div>
                                <span className="py-[2px]">Dashboard</span>
                            </div>
                            <p className="mt-2 ">
                                Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat
                                duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.
                            </p>
                        </div>
                    </div>
                </div>

                <Divider />
                
            </div>
        </div>
    )
}

export default FeaturedWorks