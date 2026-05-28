import React from "react";
import { LiaShippingFastSolid } from "react-icons/lia";
import { PiKeyReturnLight } from "react-icons/pi";
import { BsWallet2 } from "react-icons/bs";
import { LiaGiftSolid } from "react-icons/lia";
import { BiSupport } from "react-icons/bi";
import { IoChatboxOutline } from "react-icons/io5";
import { GrFacebookOption } from "react-icons/gr";
import { AiOutlineYoutube } from "react-icons/ai";
import { FaPinterestP } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";

import Link from "next/link";
const Footer = () => {
  return (
    <footer className="bg-[#FAFAFA] pt-8">
      <div className="container">
        <div className="flex items-center justify-center gap-2 py-3 lg:py-5 pb-0 lg:pb-6 lg:px-5 scrollableBox footerBoxWrap">
          <div className="col flex items-center justify-center flex-col group w-[15%] ">
            <LiaShippingFastSolid className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-semibold">Free Shipping</h3>
            <p className="text-[13px] text-gray-500 font-medium">
              For all Orders Over $100
            </p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%] ">
            <PiKeyReturnLight className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-semibold">30 Days Returns</h3>
            <p className="text-[13px] text-gray-500 font-medium">
              For an Exchange Product
            </p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%] ">
            <BsWallet2 className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-semibold">Secured Payment</h3>
            <p className="text-[13px] text-gray-500 font-medium">
              Payment Cards Accepted
            </p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%] ">
            <LiaGiftSolid className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-semibold">Special Gifts</h3>
            <p className="text-[13px] text-gray-500 font-medium">
              Our First Product Order
            </p>
          </div>
          <div className="col flex items-center justify-center flex-col group w-[15%] ">
            <BiSupport className="text-[40px] transition-all duration-300 group-hover:text-primary group-hover:-translate-y-1" />
            <h3 className="text-[16px] font-semibold">Support 24/7</h3>
            <p className="text-[13px] text-gray-500 font-medium">
              Contact us Anytime
            </p>
          </div>
        </div>

        <hr className="border-gray-300!" />

        <div className="flex justify-between py-5">
          <div className="col1 border-r w-[20%] border-gray-300">
            <h3 className="text-[20px] font-semibold text-gray-700 py-4">
              Contact Us
            </h3>
            <p className="pb-4 text-[14px]">
              BroBazar - Mega Super Store
              <br />
              507-Union Trade Centre France
            </p>
            <Link
              href={"mailto:sudipabc17@gmail.com"}
              className=" text-md font-medium text-gray-700 hover:text-primary "
            >
              someone@example.com
            </Link>

            <h1 className="text-xl font-bold text-primary pt-4">
              (+91) 9083812667
            </h1>

            <div className="py-4 flex items-center gap-4 ">
              <IoChatboxOutline size={40} className="text-primary" />
              <h3 className="text-[16px] font-medium text-gray-700  t">
                Online Chat <br />
                Get Expert Help
              </h3>
            </div>
          </div>
          <div className="col2 w-[30%] flex justify-between gap-5 pl-10 ">
            <div>
              <h3 className="text-[20px] font-semibold text-gray-800 py-4">
                Products
              </h3>
              <ul className="list">
                <li className="list-none text-[14px] w-full mb-2 ">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Prices drop
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    New Products
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Best Sales
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Contact us
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Sitemap
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Stores
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-[20px] font-semibold text-gray-800 py-4">
                Our Company
              </h3>
              <ul className="list">
                <li className="list-none text-[14px] w-full mb-2 ">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Delivery{" "}
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Legal Notice
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Terms and Condition of use{" "}
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    About us
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Secure Payment
                  </Link>
                </li>
                <li className="list-none text-[14px] w-full mb-2">
                  <Link
                    href={"/"}
                    className="link text-[15px] font-semibold text-gray-500 hover:text-primary"
                  >
                    Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col3 w-[50%] flex flex-col gap-3 items-start pl-20">
            <h3 className="text-[20px] font-semibold text-gray-700 py-4 ">
              Subscribe to NewsLetter
            </h3>
            <p>
              Subscribe to our latest newsletter to get news about special
              discounts.
            </p>
            <form className="gap-5 flex flex-col w-full">
              <input
                type="text"
                placeholder="Your email address"
                className="ps-6 h-12 outline-none border border-gray-200 hover:border-gray-300 rounded-md w-full"
              />
              <div>
                <button className="bg-primary text-white px-4 py-3 rounded-md font-semibold text-[15px] hover:bg-secondary transition ">
                  SUBSCRIBE
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <hr className="border-gray-300" />
      <div className=" contianer flex justify-between items-center p-2">
        <div className="col1 flex gap-1 ps-30">
          <Link
            href={"/"}
            className=" h-10 w-10 rounded-full border border-gray-300 flex justify-center items-center text-gray-600 hover:text-white hover:bg-primary"
          >
            <GrFacebookOption size={20} />
          </Link>
          <Link
            href={"/"}
            className=" h-10 w-10 rounded-full border border-gray-300 flex justify-center items-center text-gray-600 hover:text-white hover:bg-primary"
          >
            <AiOutlineYoutube size={20} />
          </Link>
          <Link
            href={"/"}
            className=" h-10 w-10 rounded-full border border-gray-300 flex justify-center items-center text-gray-600 hover:text-white hover:bg-primary"
          >
            <FaPinterestP size={20} />
          </Link>
          <Link
            href={"/"}
            className=" h-10 w-10 rounded-full border border-gray-300 flex justify-center items-center text-gray-600 hover:text-white hover:bg-primary"
          >
            <FaInstagram size={20} />
          </Link>
        </div>
        <div className="col2">© Ecommerce Template</div>
        <div className="col3 flex gap-1">
          <img src={"card1.png"} alt="card" />
          <img src={"card2.png"} alt="card" />
          <img src={"card3.png"} alt="card" />
          <img src={"card4.png"} alt="card" />
          <img src={"card5.png"} alt="card" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
