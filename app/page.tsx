import Baner from "@/componentes/baner";
import Footer from "@/componentes/footer";
import Formulario from "@/componentes/formulario";
import Header from "@/componentes/header";
import Proyectos from "@/componentes/proyectos";
import Tecnologias from "@/componentes/tecnologias";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center w-full bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full  flex-col space-y-6 dark:bg-black sm:items-start">
        <Header></Header>
        <Baner></Baner> 
        <Tecnologias></Tecnologias>
        <Proyectos/>
        <Formulario></Formulario>
        <Footer></Footer>
      </main>
    </div>
  );
}
