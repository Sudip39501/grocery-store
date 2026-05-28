import { Button } from "@mui/material";
import React from "react";
import { IoSearchOutline } from "react-icons/io5";

const Search = () => {
  return (
    <div className="bg-[#F6F6F6] w-150 h-12.5 rounded-md relative border border-gray-200 hover:border-gray-300">
      <input type="text" className="w-full h-full outline-none border-0 px-4" placeholder="Scearch for products..." />
      <button className="h-10 w-10 rounded-full absolute top-1.5 right-2 z-50 flex justify-center  items-center cursor-pointer hover:bg-gray-200">
        <IoSearchOutline size={25} />
      </button>
    </div>
  );
};

export default Search;
