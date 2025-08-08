import AmazonPay from "@/assets/svg/AmazonPay.svg";
import AmazonFireTv from "@/assets/svg/Footer/AmazonFireTv.svg";
import AndroidTV from "@/assets/svg/Footer/AndroidTV.svg";
import ArrowRight from "@/assets/svg/Footer/ArrowRight.svg";
import Camera from "@/assets/svg/Footer/Camera.svg";
import Encoding from "@/assets/svg/Footer/Encoding.svg";
import IOS from "@/assets/svg/Footer/IOS.svg";
import Satellite from "@/assets/svg/Footer/Satellite.svg";
import Storage from "@/assets/svg/Footer/Storage.svg";
import Web from "@/assets/svg/Footer/Web.svg";
import { Check } from "lucide-react";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="bg-[#050302]">
      <div
        className="py-20"
        style={{
          background: `radial-gradient(circle 550px at bottom, #05583590 0%, rgba(241, 109, 15, 0) 100%)`,
        }}
      >
        <div className="font-[700] text-3xl md:text-4xl text-center">
          Architecture Design
        </div>
        <p className="text-center mt-2 text-sm md:text-md px-4">
          Our streaming architecture flow to empower the next billions of
          digital video viewers!
        </p>
        <div className="grid xl:flex justify-around gap-20 xl:gap-4 mt-25 max-w-[300px] md:max-w-[660px] xl:max-w-[1220px] mx-auto">
          <div className="grid md:flex gap-15 xl:gap-20">
            <div className="relative border min-w-[300px] xl:min-w-auto p-4 rounded-3xl">
              <div className="bg-[#006F42] rounded-md p-3 text-center">
                SOURCE ACQUISITION
              </div>
              <div className="mt-8 grid justify-center gap-8 text-sm">
                <div className="flex items-center gap-4">
                  <Image src={Satellite} alt="Satellite" /> Satellite Downlink{" "}
                  <br />
                  Facilities
                </div>
                <div className="flex items-center gap-4">
                  <Image src={Camera} alt="Camera" /> Camera
                </div>
                <div className="flex items-center gap-4">
                  <Image src={Encoding} alt="Encoding" /> Encoding
                </div>
                <div className="flex items-center gap-4">
                  <Image src={Storage} alt="Storage" /> File Storage
                </div>
              </div>
              <div className="hidden xl:block absolute -top-3 -right-1/3 -translate-x-[5px]">
                <Image src={ArrowRight} alt="Arrow Right" />
              </div>
              <div className="block xl:hidden font-[700] text-7xl absolute -top-5 -right-6 -translate-x-1/2 -translate-y-1/2">
                1
              </div>
            </div>
            <div className="relative border min-w-[300px] xl:min-w-auto flex flex-col p-4 rounded-3xl">
              <div className="bg-[#006F42] rounded-md p-3 text-center">
                INGEST & PROCESSING
              </div>
              <div className="bg-[#E2FFF3] flex justify-center py-3 pr-3 rounded-md mt-3">
                <ul className="text-black text-xs space-y-2">
                  <li className="flex gap-1">
                    <Check size={15} className="text-[#10B0B3]" /> Live
                    Transcoding
                  </li>
                  <li className="flex gap-1">
                    <Check size={15} className="text-[#10B0B3]" /> ABR
                    Processing
                  </li>
                  <li className="flex gap-1">
                    <Check size={15} className="text-[#10B0B3]" /> VOD
                    Transcoding
                  </li>
                </ul>
              </div>
              <div>
                <div className="mt-2 text-xs text-center bg-[#434248] rounded-tr-md rounded-tl-md p-2">
                  CONTENT MANAGEMENT
                </div>
                <div className="bg-[#E2FFF3] flex justify-center pr-5 py-2 rounded-br-md rounded-bl-md xl:h-full">
                  <ul className="text-black text-xs space-y-2">
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> Live
                    </li>
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> Online DVR
                    </li>
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> Cloud
                      Playout
                    </li>
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> VOD
                    </li>
                  </ul>
                </div>
              </div>
              <div className="hidden xl:block absolute -top-3 -right-1/3 -translate-x-[5px]">
                <Image src={ArrowRight} alt="Arrow Right" />
              </div>
              <div className="block xl:hidden font-[700] text-7xl absolute -top-5 -right-10 -translate-x-1/2 -translate-y-1/2">
                2
              </div>
            </div>
          </div>
          <div className="grid md:flex gap-15 xl:gap-20">
            <div className="relative border min-w-[300px] xl:min-w-auto p-4 rounded-3xl">
              <div className="bg-[#006F42] rounded-md p-3 text-center">
                MONETIZATION & DELIVERY
              </div>
              <div>
                <div className="mt-2 text-xs text-center bg-[#434248] rounded-tr-md rounded-tl-md p-2">
                  CONTENT MANAGEMENT
                </div>
                <div className="bg-[#E2FFF3] flex justify-center pr-5 py-2 rounded-br-md rounded-bl-md">
                  <ul className="text-black text-xs space-y-2">
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> Stats
                      Analytics
                    </li>
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> CRM
                      <Check size={15} className="ms-2 text-[#10B0B3]" /> API
                    </li>
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> Rights
                      Management
                    </li>
                    <li className="flex gap-1">
                      <Check size={15} className="text-[#10B0B3]" /> AD
                      Insertion
                    </li>
                  </ul>
                </div>
              </div>
              <div>
                <div className="mt-2 text-xs text-center bg-[#434248] rounded-tr-md rounded-tl-md p-2">
                  CONTENT MANAGEMENT
                </div>
                <div className="bg-[#E2FFF3] flex justify-center py-2 rounded-br-md rounded-bl-md">
                  <ul className="text-black text-xs space-y-2 mx-4 flex-1">
                    <li className="bg-white w-full px-3 py-2 rounded-md shadow-[0_0_5px_1px_rgba(0,0,0,0.1)] font-semibold">
                      Security Layer & Monitoring
                    </li>
                    <li className="bg-white w-full px-3 py-2 rounded-md shadow-[0_0_5px_1px_rgba(0,0,0,0.1)]">
                      <Image
                        src={AmazonPay}
                        alt="AmazonPay"
                        className="mx-auto w-1/2 xl:w-auto"
                      />
                    </li>
                  </ul>
                </div>
              </div>
              <div className="hidden xl:block absolute -top-3 -right-1/3 -translate-x-[20px]">
                <Image src={ArrowRight} alt="Arrow Right" />
              </div>
              <div className="block xl:hidden font-[700] text-7xl absolute -top-5 -right-10 -translate-x-1/2 -translate-y-1/2">
                3
              </div>
            </div>
            <div className="relative border min-w-[300px] xl:min-w-auto p-4 rounded-3xl">
              <div className="bg-[#006F42] my-auto rounded-md p-3 text-center">
                DEVICES
              </div>
              <div className="grid gap-6 mt-12 place-items-center">
                <Image src={AndroidTV} alt="AndroidTV" />
                <Image src={IOS} alt="IOS" />
                <Image src={Web} alt="Web" />
                <Image src={AmazonFireTv} alt="AmazonTv" />
              </div>
              <div className="block xl:hidden font-[700] text-7xl absolute -top-5 -right-10 -translate-x-1/2 -translate-y-1/2">
                4
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
