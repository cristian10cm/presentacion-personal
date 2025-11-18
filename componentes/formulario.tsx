import React from 'react'
import Button from './ui/button'

const Formulario = () => {
  return (
    <div className='min-h-screen w-full p-4 bg-emerald-700 flex flex-col items-center justify-center gap-6 ' id='contacto'>
        <h2 className='text-2xl max-w-[80%] text-center lg:text-6xl'>¡ Contactame !</h2>
            <form action="" className='border-2 w-full max-w-2xl gap-4 border-white rounded-3xl p-4 flex flex-col '>
 
                <input type="text" className='p-3 border-2 border-white rounded-2xl' placeholder='Nombre completo... ' />
                <input type="number" className='p-3 border-2 border-white rounded-2xl' placeholder='Numero de teléfono...' />
                <input type="email" className='p-3 border-2 border-white rounded-2xl' placeholder='Correo...' />
                <textarea className='p-3 border-2 border-white rounded-2xl resize-none' placeholder='Comentarios...'/>
                <Button nameB='Enviar' className='p-3 border-2 border-white rounded-2xl'/>
            </form>
    </div>
  )
}

export default Formulario
