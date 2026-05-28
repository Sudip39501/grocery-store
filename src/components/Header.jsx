import Image from "next/image";
import Link from "next/link";
import React from "react";
import Search from "@/components/Search";
import Nav from "@/components/Nav";
import { IoMdHeartEmpty } from "react-icons/io";
import { LiaShoppingBagSolid } from "react-icons/lia";


const Header = () => {
  return (
    <div className="headerwrapper sticky shadow-md top-0 z-50 bg-white">

    <header className="border-b border-gray-200 ">
      <div className="container flex items-center justify-between py-3">
        <div className="logo ">
          <Link href={"/"}>
            <Image src={"/logo.png"} width={200} height={60} alt="image" />
          </Link>
        </div>
        <Search />
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-3">
            <Link href={"/login"} className="hover:text-primary">
              Login
            </Link>
            <span>|</span>
            <Link href={"/register"} className="hover:text-primary">
              Register
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <Link href={"/wishlist"} className="relative flex group">
              <span className="bg-red-600 absolute text-white w-4  h-4 text-[12px] rounded-full flex items-center justify-center font-light -top-0.5 -right-1.5 z-50">
                3
              </span>
              <IoMdHeartEmpty size={25} className="text-gray-700 group-hover:text-primary" />
            </Link>
            <Link href={"/cart"} className="relative group">
              <span className="bg-red-600 absolute text-white w-4  h-4 text-[12px] rounded-full flex items-center justify-center font-light -top-0.5 -right-1.5 z-50">
                5
              </span>
              <LiaShoppingBagSolid size={25} className="text-gray-700 group-hover:text-primary " />
            </Link>
          </div>
        </div>
      </div>
    </header>
    <Nav />
    </div>
  );
};

export default Header;
