import { products } from "@/app/datas/Praducts";
import Link from "next/link";
import React from "react";

interface DetailProps {
  params: {
    id: string;
  };
}

function Detail({ params }: DetailProps) {
  const { id } = params;
const currentProduct=products.find(item=>item.id===+id)
return (
  <div className="py-5 px-10 flex  rounded-xl">
  <div className="bg-blue-500 p-4 rounded-2xl  shadow-lg w-64 text-center transform transition duration-300 ">
    <img
      src={currentProduct?.image}
      alt={currentProduct?.name}
      className="w-full h-40 object-cover rounded-lg mb-4 border-2 border-white"
    />
    <p className="text-sm text-gray-100 mb-2">ID: {id}</p>
    <h2 className="text-xl font-bold text-white mb-1">
      {currentProduct?.name}
    </h2>
    <h3 className="text-lg font-semibold text-yellow-200">
      ${currentProduct?.price}
    </h3>
  <Link href="/register" className="text-green-600 hover:underline text-2xl">
  Register
</Link>
  </div>
</div>

);



}

export default Detail;
