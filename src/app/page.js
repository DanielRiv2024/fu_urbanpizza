import Image from "next/image";
import CategoryList from "@/components/category-list";
export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-black">
      <main className="flex flex-col items-center">
         <Image
            src="/logo.jpeg"
            alt="Pizza deliciosa"
            width={120}
            height={120}
            className="rounded-lg my-10"
          />
        <div className="flex flex-col gap-4 justify-center items-center ">
         
          <p className="text-3xl font-bold ">¿Qué se te antoja hoy?</p>
          <p className="text-md text-gray-400">Selecciona una categoría para comenzar tu pedido</p>
        </div>
<CategoryList/>
      </main>
    </div>
  );
}
