import Link from "next/link";
import React from "react";
import { LiaAngleDownSolid } from "react-icons/lia";

const Nav = () => {
  return (
   

    <div className="container flex items-center  justify-between  py-6 ">
      <Link href={"/"} className="hover:text-primary">
        {" "}
        Home
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Fruits & Vegetables
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Meats & Seafood
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Breaksfast & Dairy
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Breads & Bakery
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Beverages
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Frozen Foods
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Biscuits & Snacks
      </Link>
      <Link href={"/products"} className="hover:text-primary">
        {" "}
        Grocery & Staples
      </Link>
      {/* <Link href={"/"}> More</Link> */}

      <div className="relative group">
        <span className="hover:text-primary flex items-center gap-2">
          More
          <LiaAngleDownSolid size={16} />
        </span>
        <div className=" absolute h-10 "></div>
        <div className="dropdown-menu absolute bg-white w-46 flex flex-col top-full right-0 gap-2.5 shadow-[0px_0px_8px_gray] rounded-md overflow-hidden px-3 py-5 font-medium text-[14px]! invisible opacity-0 transition group-hover:opacity-100 group-hover:visible z-50 ">
          <Link href={"/products"} className="hover:text-primary">
            {" "}
            Frozen Foods
          </Link>
          <Link href={"/products"} className="hover:text-primary">
            {" "}
            Biscuits & Snacks
          </Link>
          <Link href={"/products"} className="hover:text-primary">
            {" "}
            Grocery & Staples
          </Link>
          <Link href={"/products"} className="hover:text-primary">
            {" "}
            Frozen Foods
          </Link>
          <Link href={"/products"} className="hover:text-primary">
            {" "}
            Biscuits & Snacks
          </Link>
          <Link href={"/products"} className="hover:text-primary">
            {" "}
            Grocery & Staples
          </Link>
        </div>
      </div>
    </div>

   
  );
};

export default Nav;





// in the  hover thing i can use state for more better approach