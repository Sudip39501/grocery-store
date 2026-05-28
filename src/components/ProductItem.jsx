import Link from "next/link";
import React from "react";
import Rating from "@mui/material/Rating";
import { Button } from "@mui/material";

const ProductItem = () => {
  return (
    <div className="productItem shadow-md w-full p-3 bg-white rounded-md flex flex-col gap-2">
      <Link href={"/"} className="img overflow-hidden group">
        <img
          src={"/product1.png"}
          alt="product image"
          className="transition group-hover:scale-105"
        />
      </Link>
      <span className="text-12px text-gray-700">Bingo</span>
      <div className="info ">
        <Link
          href={"/"}
          className="text-[15px] text-gray-800 font-medium hover:text-primary "
        >
          100 Percent Apple Juice – 64 fl oz Bottle
        </Link>
      </div>
      <Rating name="read-only" value={4} readOnly size="small" />
      <div className="flex items-center justify-between ">
        <span className="text-[#CB0000] font-medium">$25.99</span>
        <span className="text-[#A4A4A4] font-medium line-through">$38.10</span>
      </div>
        <Button className="btn-border-g">Add to Card</Button>
    </div>
  );
};

export default ProductItem;
