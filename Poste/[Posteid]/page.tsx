import React from 'react'

async function page({params,searchParams}:{params:Promise<{Posteid:string}>;searchParams:Promise<{lang?:string}>}) {
    const {Posteid}=(await params);
const{lang = "en"}=(await searchParams);

if(lang==="en"){
    return(
        <div className="h-screen w-full  flex justify-center  items-center text-black font-bold">
            <h1 className="text-4xl p-8 bg-blue-300 font-bold">this is the post{Posteid}</h1>
        </div>
    )
}
else{
    return(
        <div className='h-screen w-full bg-white flex justify-center items-center text-black font-bold'>
            <h1 className='bg-blue-300 p-8 text-4xl font-bold'>شما در حال خواندن پست{Posteid}هستید</h1>
        </div>
    )
}
}

export default page