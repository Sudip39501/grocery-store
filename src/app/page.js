import Banner from "@/components/Banner";
import CatSlider from "@/components/CatSlider";
import HomeSlider from "@/components/HomeSlider";
import PopulerProducts from "@/components/PopulerProducts";
import ProductSlider from "@/components/ProductSlider";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="sliderWrapper bg-[#F1F1F1] py-4 ">
        <HomeSlider />
        <CatSlider />
      </div>
      <PopulerProducts />
      <Banner />

      <section className="container">
        <div className="flex items-center justify-between">
          <div className="col1 w-[30%] ">
            <h2 className="text-[20px] text-gray-800 font-medium">
              Latest Products
            </h2>
          </div>
          
          <Link  href={"/"} className="flex gap-2 items-center justify-center hover:text-primary font-medium">View All <FaArrowRightLong size={15}/> </Link>
        </div>
        <ProductSlider />
      </section>
      <section className="container">
        <div className="flex items-center justify-between">
          <div className="col1 w-[30%] ">
            <h2 className="text-[20px] text-gray-800 font-medium">
              Feature Products
            </h2>
          </div>
          
          <Link  href={"/"} className="flex gap-2 items-center justify-center hover:text-primary font-medium">View All <FaArrowRightLong size={15}/> </Link>
        </div>
        <ProductSlider />
      </section>
      <section className="container">
        <div className="flex items-center justify-between">
          <div className="col1 w-[30%] ">
            <h2 className="text-[20px] text-gray-800 font-medium">
              Breaksfast & Dairy
            </h2>
          </div>
          
          <Link  href={"/"} className="flex gap-2 items-center justify-center hover:text-primary font-medium">View All <FaArrowRightLong size={15}/> </Link>
        </div>
        <ProductSlider />
      </section>

     

    </>
  );
}
