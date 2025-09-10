import React from "react";

function Card({ items }) {
  return (
    <div className="border p-4 rounded shadow-md flex flex-col items-center bg-blue-400">
      <img
        src={items.image}
        alt={items.name}
        className="w-40 h-40 object-cover rounded"
      />
      <h2 className="text-lg font-bold mt-2">{items.name}</h2>
      <p className="text-gray-600">${items.price}</p>
    </div>
  );
}

export default Card;
