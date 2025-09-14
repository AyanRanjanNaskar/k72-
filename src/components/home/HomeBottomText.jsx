import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-2 pb-2.5'>
      <Link className='text-[6vw] px-7 uppercase border-2 border-white rounded-full leading-[6vw] pt-3 text-center ' to={'/projects'}>Projects</Link>
      <Link className='text-[6vw] px-7 uppercase border-2 border-white rounded-full leading-[6vw] pt-3 text-center ' to={'/agence'}>Agence</Link>
    </div>
  )
}

export default HomeBottomText