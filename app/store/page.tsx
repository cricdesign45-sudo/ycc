"use client";

import Image from "next/image";
import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";

const products = [
  {
    id: 1,
    name: "Cricket Jersey",
    price: "₹999",
    image: "/images/jersey.jpg",
  },
  {
    id: 2,
    name: "Cricket Bat",
    price: "₹2,499",
    image: "/images/bat.jpg",
  },
  {
    id: 3,
    name: "Batting Gloves",
    price: "₹799",
    image: "/images/gloves.jpg",
  },
  {
    id: 4,
    name: "Cricket Shoes",
    price: "₹1,999",
    image: "/images/shoes.jpg",
  },
];

export default function StorePage() {
  return (
    <div className="min-h-screen px-4 py-10 md:px-16">
      {/* Heading */}
      <AnimateIn>
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-8">
          🛒 Store
        </h1>
        <p className="text-center text-gray-500 mb-12">
          Buy premium cricket gear and academy merchandise
        </p>
      </AnimateIn>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <AnimateIn key={product.id}>
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-xl transition p-4">
              
              {/* Image */}
              <div className="relative w-full h-48 mb-4">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover rounded-xl"
                />
              </div>

              {/* Details */}
              <h2 className="text-lg font-semibold">{product.name}</h2>
              <p className="text-green-600 font-bold mb-3">
                {product.price}
              </p>

              {/* Button */}
              <Link
                href={`https://wa.me/?text=I want to buy ${product.name}`}
                target="_blank"
                className="block text-center bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition"
              >
                Buy on WhatsApp
              </Link>
            </div>
          </AnimateIn>
        ))}
      </div>
    </div>
  );
}
