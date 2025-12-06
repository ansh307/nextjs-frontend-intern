import React from 'react'
import NavbarItems from './NavbarItems'

export const NavRoutes = [
    {
       label: "Works",
       href : "/works"
    },
    {
        label: "Blog",
        href : "/blogs"
     },
     {
        label: "Contact",
        href : "/contact"
     }
]

const NavbarRoutes = () => {
  return (
    <div className='flex gap-8'>
      {NavRoutes.map((route, index) => (
        <NavbarItems key={index} label={route.label} href={route.href} />
      ))}
    </div>
  )
}

export default NavbarRoutes