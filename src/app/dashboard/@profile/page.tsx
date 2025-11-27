import Link from 'next/link'
import React from 'react'

function page() {
  return (
    <div> 
      <h1 className='p-5'>
        Profile sections
      </h1>
      <Link href="dashboard/friends" className='text-1xl bg-green-900 text-white p-4 rounded-md  '> Go to friends Profile </Link>
    </div>
  )
}

export default page;