import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div> 
      <h1 className='text-2xl mb-4'>
        Friends section
      </h1>
      <Link href="/dashboard" className= ' rounded mt-2 text-1xl p-6 bg-green-500 text-white '> Go to main dashboard</Link>

      
    </div>
  )
}

export default page;