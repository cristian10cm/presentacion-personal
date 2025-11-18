import React from 'react'
const techIcons = [
  { src: "/sass.png", alt: "Sass icon"  },
  { src: "/ts.png", alt: "TS icon" },
  { src: "/js.png", alt: "JS icon" },
  { src: "/css.png", alt: "CSS icon" },
  { src: "/next.jpg", alt: "Next icon" },
  { src: "/sql.jpg", alt: "SQL icon" },
  { src: "/react.png", alt: "React icon" },
  { src: "/tailwind.png", alt: "Tailwind icon" },
  { src: "/hmtl.png", alt: "HTML icon" },
];
const Tecnologias = () => {
    
  return (
    <div className='min-h-screen justify-center items-center  bg-emerald-900 w-full flex flex-col space-y-6' id='tecnologias'>
        <h2 className='text-2xl max-w-[80%] text-center lg:text-6xl'>Tecnologías</h2>
      <div className='max-w-3xl grid grid-cols-3 gap-4 p-4'>
       {
        techIcons.map((item,k)=>
             <div className='w-full rounded-2xl h-[170px] p-4 flex items-center justify-center hover:bg-white/30 border-2 bg-emerald-950/50'>
                <img className=' w-full h-full object-contain ' src={item.src} alt={item.alt} key={k}  />
             </div>
        )
       }
       
      </div>
    </div>
  )
}

export default Tecnologias
