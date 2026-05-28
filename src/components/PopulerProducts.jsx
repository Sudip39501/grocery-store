"use client";

import React from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ProductSlider from "./ProductSlider";

const PopulerProducts = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  return (
    <section className="mt-5">
      <div className="container ">
        <div className="flex items-center justify-between">
          <div className="col1 w-[30%] ">
            <h2 className="text-[20px] text-gray-800 font-medium">
              Popular Products
            </h2>
            <p className="text-[15px] text-gray-800 font-light">
              Do not miss the current offers
            </p>
          </div>
          <div className="col2 w-[70%] flex items-center justify-end">
            <Tabs
              value={value}
              onChange={handleChange}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="scrollable auto tabs example"
            >
              <Tab
                label="Fruits & Vegetables"
                onClick={() => {
                  console.log("Fruits clicked");
                }}
              />
              <Tab label=" Meats & Seafood" />
              <Tab label="Breaksfast & Dairy" />
              <Tab label="Breads & Bakery" />
              <Tab label="Beverages" />
              <Tab label="Frozen Foods" />
              <Tab label="Biscuits & Snacks" />
              <Tab label="Grocery & Staples" />
              <Tab label="Baby & Pregnancy" />
              <Tab label="Healthcare" />
              <Tab label="Fruits & Vegetables" />
              <Tab label=" Meats & Seafood" />
              <Tab label="Breaksfast & Dairy" />
              <Tab label="Breads & Bakery" />
              <Tab label="Beverages" />
            </Tabs>
          </div>
        </div>
        <ProductSlider/>
       
      </div>
    </section>
  );
};

export default PopulerProducts;
