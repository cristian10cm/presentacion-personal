import React from 'react'

const Button = ({className,nameB,Onclick}:{className?:string,nameB:string,Onclick?:()=>void}) => {
  return (
   <button onClick={Onclick} className={`${className}  p-2 rounded-md cursor-pointer h-fit hover:bg-white/30 border-2 bg-emerald-950/50 flex justify-center items-center `}>{nameB}</button>
  )
}

export default Button
