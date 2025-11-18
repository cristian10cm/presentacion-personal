import React from 'react'

const Baner = () => {
  return (
    <div  className='flex flex-col mt-25 lg:m-0 lg:flex-row gap-6 w-full justify-center min-h-screen items-center' id='sobre-mi'>
        <div className='w-[150px] h-[150px] lg:w-[300px] lg:h-[300px] bg-white overflow-hidden rounded-full'>
            <img src="/perfil.jpg" className='w-full h-full object-cover' />
        </div>
        <div className='p-4 max-w-4xl items-center flex flex-col gap-6'>
                <h1 className='text-2xl max-w-[80%] text-center lg:text-6xl text-emerald-700'>
                    {"<"} <span className='text-white'>Cristhian Sebastián Cruz Murcia</span> {"/>"}
                </h1>
                Ingeniero en desarrollo de software en quinto semestre de formación, y técnico en programación de
                software con capacitación en desarrollo web Front End. Experiencia informal en maquetación web,
                programación Front End, uso de tecnologías como HTML, CSS, JavaScript, TypeScript, Next.js, y
                frameworks como React, gestión de datos, control de versiones, soporte técnico básico, respuesta y
                solución de requerimientos, implementación de cambios, servicio al cliente, y reporte de novedades.
                Con habilidades en iniciativa, orientación al servicio, comunicación asertiva, y capacidad de análisis.             
        </div>
    </div>
  )
}

export default Baner
