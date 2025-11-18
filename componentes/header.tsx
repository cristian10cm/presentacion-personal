'use client'
import { useState } from "react"
import Button from "./ui/button"

const Header = () => {
  const [active,setActive] = useState<boolean>(false)
  return (
        <div className='bg-emerald-950 z-100 w-full flex items-center justify-between p-4 fixed top-0'>
              {  !active ?
                <>
                  <img src='/db.png' className=" h-[40px] lg:h-[70px]"/>
                  <p className="text-2xl block lg:hidden" onClick={()=>setActive(true)} >
                     =
                    </p>
                </>:
                <p className="text-2xl absolute top-3 right-3 block lg:hidden" onClick={()=>setActive(false)}>x</p>
                }
                <div className=" gap-2 hidden lg:flex">
                    <a href="#sobre-mi">
                      <Button nameB="Sobre mí"/>
                    </a>
                    <a href="#tecnologias">
                       <Button nameB="Tecnologías"/>
                    </a>
                    <a href="#proyectos">
                      <Button nameB="Proyectos"/>
                    </a>
                    <a href="#contacto">
                      <Button nameB="Contacto"/>
                    </a>
                </div>
                {
                  active &&
                  <div className="flex items-center justify-center lg:hidden w-screen h-screen z-20">
                     <div className=" flex justify-center  items-center flex-col gap-4 ">
                    <a href="#sobre-mi">
                      <Button  nameB="Sobre mí" Onclick={()=>setActive(false)}/>
                    </a>
                    <a href="#tecnologias">
                       <Button Onclick={()=>setActive(false)} nameB="Tecnologías"/>
                    </a>
                    <a href="#proyectos">
                      <Button Onclick={()=>setActive(false)} nameB="Proyectos"/>
                    </a>
                    <a href="#contacto">
                      <Button Onclick={()=>setActive(false)} nameB="Contacto"/>
                    </a>
                </div> 
                </div>
                }
        </div>
  )
}

export default Header
