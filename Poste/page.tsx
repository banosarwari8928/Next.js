import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div className='h-screen w-full flex justify-between items-center p-4  font-bold'>
        <h1 className='text-4xl bg-gray-500 text-white rounded p-8 '>All post</h1>
        <Link className='bg-gray-500  text-white rounded p-8' href="/Poste/1?lang=en">poste 1 in English</Link>
        <Link className='bg-gray-500  text-white rounded p-8' href="/Poste/1?lang=fa">poste 1 in persian</Link>
    </div>

  )
}

export default page