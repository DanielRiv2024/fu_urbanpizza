"use client"

import { FaPizzaSlice, FaHamburger, FaGlassCheers, FaIceCream } from "react-icons/fa"

const categories = [
  {
    id: "pizza",
    name: "Pizzas",
    icon: FaPizzaSlice,
  },
  {
    id: "burger",
    name: "Hamburguesas",
    icon: FaHamburger,
  },
  {
    id: "drinks",
    name: "Refrescos",
    icon: FaGlassCheers,
  },
  {
    id: "desserts",
    name: "Postres",
    icon: FaIceCream,
  },
  
]

export default function CategoryList() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
      {categories.map((category) => {
        const Icon = category.icon

        return (
          <button
            key={category.id}
            className="
              flex flex-col items-center justify-center gap-2
              bg-zinc-800
              border border-zinc-600
              rounded-xl
              p-4
              transition-all duration-200
              hover:border-orange-500
              active:border-orange-500
            "
          >
            <Icon className="text-orange-500 text-3xl" />
            <span className="text-white font-semibold">
              {category.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}
