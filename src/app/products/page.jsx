"use client";

import Sidebar from "@/components/Sidebar";
import { Button } from "@mui/material";
import React, { useState } from "react";
import ProductItem from "../../components/ProductItem";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

const ProductPage = () => {
  const [openFilter, setOpenFilter] = useState(false);
  const [filterOption, setFilterOption] = useState("Name A to Z");
  return (
    <section className="py-5 bg-white">
      <div className="container flex gap-5 ">
        <div className="sideberWrapper w-[18%]">
          <Sidebar />
        </div>
        <div className=" w-[82%]  rightContent ">
          <div className="top-strip w-full bg-[#f1f1f1] h-15 p-2 rounded-md flex items-center justify-between  sticky top-40 z-49">
            <div className="ps-4 text-[16px] font-semibold text-gray-700">
              There are 25 Products.
            </div>
            <div className="text-[16px] font-semibold text-gray-700 gap-3 flex items-center relative ">
              <span>Sort By</span>

              <div className="relative">
                <Button
                  className="text-gray-800! bg-white! text-[15px]! normal-case! font-medium! px-4!"
                  onClick={() => {
                    setOpenFilter((prev) => !prev);
                    console.log(openFilter);
                  }}
                >
                  {filterOption}
                </Button>
                {openFilter && (
                  <div className=" absolute top-[105%] min-w-50 rounded-md shadow-[0px_0px_8px_gray] bg-white py-2!">
                    {filterOption != "Name A to Z" && (
                      <Button
                        className="text-gray-800! bg-white! text-[16px]! normal-case! font-medium! px-4! w-full!  hover:bg-gray-200! rounded-none!"
                        onClick={() => {
                          setOpenFilter((prev) => !prev);
                          console.log(openFilter);
                          setFilterOption("Name A to Z");
                        }}
                      >
                        Name A to Z
                      </Button>
                    )}
                    {filterOption != "Name Z to A" && (
                      <Button
                        className="text-gray-800! bg-white! text-[16px]! normal-case! font-medium! px-4! w-full!  hover:bg-gray-200! rounded-none!"
                        onClick={() => {
                          setOpenFilter((prev) => !prev);
                          console.log(openFilter);
                          setFilterOption("Name Z to A");
                        }}
                      >
                        Name Z to A
                      </Button>
                    )}
                    {filterOption != "Price Low to High" && (
                      <Button
                        className="text-gray-800! bg-white! text-[16px]! normal-case! font-medium! px-4! w-full!  hover:bg-gray-200! rounded-none!"
                        onClick={() => {
                          setOpenFilter((prev) => !prev);
                          console.log(openFilter);
                          setFilterOption("Price Low to High");
                        }}
                      >
                        Price Low to High
                      </Button>
                    )}
                    {filterOption != "Price High to Low" && (
                      <Button
                        className="text-gray-800! bg-white! text-[16px]! normal-case! font-medium! px-4! w-full! hover:bg-gray-200! rounded-none!"
                        onClick={() => {
                          setOpenFilter((prev) => !prev);
                          console.log(openFilter);
                          setFilterOption("Price High to Low");
                        }}
                      >
                        Price High to Low
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-5  gap-5 py-10">
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
            <ProductItem />
          </div>
          <div className=" flex justify-center">
            <Stack spacing={2 } className="page">
              <Pagination count={10} showFirstButton showLastButton />
            </Stack>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPage;
