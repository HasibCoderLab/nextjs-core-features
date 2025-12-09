"use client"
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'

const page = () => {
  const router = useRouter()
  return (
    <div>
      <ul>
        <Link href={"/"}> <li> Home </li> </Link>
        <Link href={"/about"}> <li> About </li> </Link>
        <Link href={"/contact"}> <li> Contact </li> </Link>           
      </ul>
      <button onClick={() => router.push("/about")} className='bg-green-400 py-2 ml-2.5 rounded-md '>
        go to About 
      </button>
    </div>
  )
}

export default page