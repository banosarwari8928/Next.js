"use client"
import { useState } from "react";

export default function page(){
    const[value,setValue]=useState(0);
    return(
     <div className="flex">
          <h1 className="bg-green-400 h-fit rounded-full p-2 m-2 w-fit">{value}</h1> 
          <button onClick={()=>setValue(value+1)} className="rounded-md bg-blue-300 p-2 h-fit m-2">Increament</button> 
          <button onClick={()=>setValue(value-1)} className="rounded-md bg-red-400 p-2  h-fit m-2">Decreament</button> 
        </div>
    );
}