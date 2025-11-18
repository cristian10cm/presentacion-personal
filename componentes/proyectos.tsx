import React from 'react'

const Proyectos = () => {
  return (
    <div className='min-h-screen w-full flex flex-col items-center justify-center gap-6' id='proyectos'>
            <h2 className='text-2xl max-w-[80%] text-center lg:text-6xl '>Proyectos</h2>
           <div className="flex flex-col p-4 lg:grid lg:grid-cols-3 gap-4 max-w-8xl">
  
  <div className="relative group border-2 bg-gray-500 " >
    <img src="/vecii.png" alt="VeciiApp" className="w-full h-64 object-cover" />

    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
      <span className="text-white text-xl font-semibold w-[80%]">Proyecto VeciiApp, con next JS, para conjuntos residenciales donde se realizo la conexión de la Api y webSockets</span>
    </div>
  </div>

  <div className="relative group border-2 bg-gray-500 ">
    <img src="/adivina.png" alt="Adivina App" className="w-full h-64 object-cover" />

    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
      <span className="text-white text-xl w-[80%] font-semibold">Shenlong adivina, es un juego donde se con un simple truco dar respuestas ocultas a preguntas echas por ti mismo, para bromear con los amigos</span>
    </div>
  </div>

  <div className="relative group border-2 bg-gray-500">
    <img src="/ucompensar.png" alt="U Compensar" className="w-full h-64 object-cover" />

    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
      <span className="text-white text-xl font-semibold w-[80%]">Trabajo de la universidad donde realizo una copia de una parte de la página de Ucompensar </span>
    </div>
  </div>

  <div className="relative group border-2 bg-gray-500">
    <img src="/netflix.png" alt="Netflix" className="w-full h-64 object-cover" />

    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
      <span className="text-white text-xl font-semibold w-[80%]">Copia de netflix usando la Api jikan</span>
    </div>
  </div>

  <div className="relative group border-2 bg-gray-500">
    <img src="/dashborad.png" alt="Dashboard" className="w-full h-64 object-cover" />

    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
      <span className="text-white text-xl font-semibold w-[80%]">Implementación de dashBoards dinamicos en VeciiApp</span>
    </div>
  </div>

  <div className="relative group border-2 bg-gray-500" >
    <img src="/pelis.png" alt="Películas" className="w-full h-64 object-cover" />

    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
      <span className="text-white text-xl font-semibold w-[80%]">Panel de películas de tuPeli.com </span>
    </div>
  </div>

</div>

    </div>
  )
}

export default Proyectos
