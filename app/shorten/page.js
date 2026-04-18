"use client"
import Link from 'next/link'
import React from 'react'
import { useState } from 'react'

const Shorten = () => {
    const [url,seturl]=useState("")
    const [shorturl,setshorturl]=useState("")
    const [generated,setGenerated]=useState("")

    const generate=()=>{
      const myHeaders = new Headers()
      myHeaders.append("Content-Type","application/json")

      const raw=JSON.stringify({
        "url":url,
        "shorturl":shorturl
      })
      
      const requestOptions = {
        method:"POST",
        headers:myHeaders,
        body:raw,
        redirect:"follow"
      }

      fetch("/api/generate",requestOptions)
          .then((response) =>response.json())
          .then((result) => {
            seturl("")
            setshorturl("")
            setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
            alert(result.message)
            console.log(result)})
          .then((error) =>console.log(error))

    }

    return (
    <div className='mx-auto bg-purple-100 max-w-lg my-16 p-16 rounded-lg flex flex-col gap-8'>
      <h1 className='font-bold text-2xl'>Generate your short URLs</h1>
      <div className='flex justify-center flex-col items-center gap-4'>
        <input type='text' 
        value={url}
        className="bg-white w-full py-2 px-4 focus:outline-purple-600" placeholder="Enter your URL" 
        onChange={e=>{seturl(e.target.value)}}/>
        <input type='text' 
        value={shorturl}
        className=' px-4 py-2 bg-white w-[25vw] focus:outline-purple-600'
        placeholder='Enter preferred short URL text' 
        onChange={e=>{setshorturl(e.target.value)}}/>
        <button onClick={generate} className='bg-purple-500 w-full my-3 text-white py-2 px-5 rounded-lg font-bold'>Generate</button>
      </div>
      {generated && <>
      <span>Your Link:</span> <code><Link target="_blank" href={generated}>{generated}</Link>
        </code></>}
    </div>
  )
}

export default Shorten
