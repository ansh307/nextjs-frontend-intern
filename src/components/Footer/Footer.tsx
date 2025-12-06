import { Facebook } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const Footer = () => {
  return (
    <div className='py-12 mt-12 text-center '>
      <div className='gap-10 flex justify-center'>
        <Image alt='facebook' src={"/footer-icons/facebook.png"} width={30} height={30} />
        <Image alt='facebook' src={"/footer-icons/instagram-logo.png"} width={30} height={30} />
        <Image alt='facebook' src={"/footer-icons/twitter.png"} width={30} height={30} />
        <Image alt='facebook' src={"/footer-icons/linkedin.png"} width={30} height={30} />
      </div>
      
      <p className='my-6 text-[#21243D]'>
        Copyright ©2020 All rights reserved
      </p>
    </div>
  )
}

export default Footer