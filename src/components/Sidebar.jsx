"use client"

import { useState } from "react";
import { LiaAngleDownSolid } from "react-icons/lia";
import { LiaAngleUpSolid } from "react-icons/lia";
import { Button } from "@mui/material";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { Collapse } from "react-collapse";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import Rating from "@mui/material/Rating";

const Sidebar = () => {
  const [isCatOpen, setIsCatOpen] = useState(true);
  const [price, setPrice] = useState([0, 3000]);
  const [isRateOpen, setIsRateOpen] = useState(true);
  return (
    <aside className="sticky top-38 flex flex-col gap-5">
      <div className="box ">
        <div className="flex items-center justify-between mb-4">
          <p className="font-semibold text-[16px] text-gray-800 ">
            Shop By Category
          </p>
          <Button
            onClick={() => {
              setIsCatOpen((prev) => !prev);
            }}
            className="min-w-10! w-10! h-10! rounded-full! hover:bg-gray-200! text-black!"
          >
            {isCatOpen ? (
              <LiaAngleDownSolid size={20} />
            ) : (
              <LiaAngleUpSolid size={20} />
            )}
          </Button>
        </div>
        <Collapse isOpened={isCatOpen}>
          <div className="scroll overflow-auto h-50 mb-4">
            <FormGroup>
              <FormControlLabel
                control={<Checkbox />}
                label="Fruits & Vegetables"
                
              />
              <FormControlLabel
                control={<Checkbox />}
                label="Meats & Seafood"
              />
              <FormControlLabel
                control={<Checkbox />}
                label="Breaksfast & Dairy"
              />
              <FormControlLabel
                control={<Checkbox />}
                label="Breads & Bakery"
              />
              <FormControlLabel control={<Checkbox />} label="Beverages" />
              <FormControlLabel control={<Checkbox />} label="Frozen Foods" />
              <FormControlLabel
                control={<Checkbox />}
                label="Biscuits & Snacks"
              />
              <FormControlLabel
                control={<Checkbox />}
                label="Grocery & Staples"
              />
              <FormControlLabel
                control={<Checkbox />}
                label="Fruits & Vegetables"
              />
              <FormControlLabel
                control={<Checkbox />}
                label="Fruits & Vegetables"
              />
            </FormGroup>
          </div>
        </Collapse>
      </div>
      <div className="box">
        <div className="flex items-center justify-between mb-5">
          <p className="font-semibold text-[16px] text-gray-800 ">
            Filter By Price
          </p>
        </div>
        <RangeSlider value={price} onInput={setPrice} min={0} max={3000} />
        <div className="flex items-center justify-between mt-4 text-lg font-medium">
          <span>${price[0]}</span>
          <span>$ {price[1]}</span>
        </div>
      </div>
      <div className="box">
        <div className="flex items-center justify-between mb-4">
          <p className="font-semibold text-[16px] text-gray-800 ">
            Filter by Rating
          </p>
          <Button
            onClick={() => {
              setIsRateOpen((prev) => !prev);
            }}
            className="min-w-10! w-10! h-10! rounded-full! hover:bg-gray-200! text-black!"
          >
            {isRateOpen ? (
              <LiaAngleDownSolid size={20} />
            ) : (
              <LiaAngleUpSolid size={20} />
            )}
          </Button>
        </div>
        <Collapse isOpened={isRateOpen}>
          <div className="scroll overflow-auto h-60 mb-4 flex flex-col gap-3">
            <div className="flex gap-2 items-center justify-start">
              <Checkbox className="p-0!" />
              <Rating name="read-only" value={5} readOnly  />
            </div>
            <div className="flex gap-2 items-center justify-start">
              <Checkbox className="p-0!" />
              <Rating name="read-only" value={4} readOnly   />
            </div>
            <div className="flex gap-2 items-center justify-start">
              <Checkbox className="p-0!" />
              <Rating name="read-only" value={3} readOnly />
            </div>

            <div className="flex gap-2 items-center justify-start">
              <Checkbox className="p-0!" />
              <Rating name="read-only" value={2} readOnly  />
            </div>
            <div className="flex gap-2 items-center justify-start">
              <Checkbox className="p-0!" />
              <Rating name="read-only" value={1} readOnly  />
            </div>
           
            
          </div>
        </Collapse>
      </div>
    </aside>
  );
};

export default Sidebar;
