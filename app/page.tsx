import Link from "next/link";
import Card from "./datas/Card";
import { products } from "@/app/datas/Praducts";

export default function Home() {
  return (
    <div className="py-5 px-10">
      <h1>Asosiy sahifasi</h1>
      <div className="grid grid-cols-4 gap-5 mt-5">
        {products.map((items) => (
          <Link key={items.id} href={`/detail/${items.id}`}>
            <Card items={items} />
          </Link>
        ))}
      </div>
    </div>
  );
}

