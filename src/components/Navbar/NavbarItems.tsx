import Link from 'next/link'
import React from 'react'

const NavbarItems = ({ label, href }: { label: string, href: string }) => {
    return (
        <div>
            <Link href={href} className='font-semibold'>{label}</Link>
        </div>
    )
}

export default NavbarItems