import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Image className="flex w-screen h-full "
      src={"/imagen.jpg"}
      width={500} 
      height={500}
      alt="BackgroundSimpsons"      
      />

    <div className="w-64 g">
      <h1>Hola mundo</h1>
    </div>

    </div>


  );
}
