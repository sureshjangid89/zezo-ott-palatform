// import AVOD from "@/assets/svg/Exclusive/AVOD.svg";
import CustomContainer from "@/components/CustomContainer";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
// import CATCHUPTV from "@/assets/svg/Exclusive/CATCHCUPTV.svg";
import EXCLUSIVECONTENTBG from "@/assets/svg/ExclusiveContentbg.svg";
// import HYBRID from "@/assets/svg/Exclusive/HYBRID.svg";
// import SVOD from "@/assets/svg/Exclusive/SVOD.svg";
// import TVOD from "@/assets/svg/Exclusive/TVOD.svg";
import AVOD from "@/assets/svg/Exclusive/new/AVOD.svg";
// import CATCHUP from "@/assets/svg/Exclusive/new/CATCHUPImg.svg";
import Coupons from "@/assets/svg/Exclusive/new/Coupons.svg";
import HYBRID from "@/assets/svg/Exclusive/new/HYBRIDImg.svg";
import SVOD from "@/assets/svg/Exclusive/new/SVOD.svg";
// import SVODp from "@/assets/svg/Exclusive/new/SVODImg.svg";
import ContentPartner from "@/assets/svg/Exclusive/new/ContentPartner.svg";
import SVODpLeft from "@/assets/svg/Exclusive/new/SVODpOverlayLeft.svg";
import SVODpRight from "@/assets/svg/Exclusive/new/SVODpOverlayRight.svg";
import TVOD from "@/assets/svg/Exclusive/new/TVODImg.svg";
import PriceDot from "@/assets/svg/PriceDot.svg";
import { Circle, CircleDot, TicketPercent } from "lucide-react";
import DynamicWorld from "./DynamicWorld";

const data = [
  {
    name: "SVOD",
    img: SVOD,
    SVOD: true,
  },
  {
    name: "AVOD",
    img: AVOD,
  },
  {
    name: "TVOD",
    img: TVOD,
    TVOD: true,
  },
  {
    name: "HYBRID",
    img: HYBRID,
    HYBRID: true,
  },
  {
    name: "Coupons & Promotion",
    img: Coupons,
    CATCHUP: true,
  },
  {
    name: "Content Partner",
    img: ContentPartner,
    SVODp: true,
  },
];

const Exclusive = () => {
  const basis =
    "grid justify-center lg:justify-start sm:basis-1/2 lg:basis-1/3 xl:basis-1/4";

  return (
    <div>
      <CustomContainer margin={false}>
        <div className="subheader-one mx-3 lg:mx-8 2xl:mx-2">
          <h2 className="header-one text-primary-kolar">EXCLUSIVE CONTENTS</h2>
          <div className="mt-3 lg:mt-5 space-y-1 lg:space-y-0 lg:flex gap-10">
            <p className="text-left lg:text-right font-[200]">
              we specialize in crafting cutting-edge OTT (Over-The-Top) app
              solutions that redefine the way you deliver and manage content.
            </p>
            <p className="text-left font-[200]">
              Our holistic approach to app development covers a wide range of
              features to ensure your success in the ever-evolving digital media
              landscape.
            </p>
          </div>
        </div>
        <div
          className="relative py-5 md:py-16 lg:py-25 xl:py-34 2xl:py-40 bg-contain bg-no-repeat"
          style={{ backgroundImage: `url(${EXCLUSIVECONTENTBG.src})` }}
        >
          <Carousel className="select-none">
            <CarouselContent>
              {data.map((item, index) => (
                <CarouselItem
                  key={index}
                  className={`${basis} xl:mx-4 2xl:mx-0`}
                >
                  <div className="relative z-0 w-fit my-10">
                    {item.img && (
                      <Image
                        src={item.img}
                        alt={item.name}
                        className="z-0 relative"
                      />
                    )}
                    {item.SVOD && (
                      <div className="absolute -top-10 -right-2 z-50">
                        <ul className="bg-gradient-to-b from-[#ffffff] to-[#99999970] backdrop-blur-md rounded-md px-4 py-4 space-y-2 text-black font-[600] text-xs xl:text-sm">
                          <li className="flex gap-2 items-center"><Image src={PriceDot} alt="PriceDot" /> ₹199/-</li>
                          <li className="flex gap-2 items-center"><Circle size={15} className="text-[#006F42]" /> ₹299/-</li>
                        </ul>
                      </div>
                    )}
                    {item.HYBRID && (
                      <>
                        <div className="absolute top-1/2 -left-6 z-50 flex bg-white text-black rounded-full px-2.5 py-2 font-bold text-xs xl:text-sm items-center">
                          SVOD <CircleDot size={20} className="ms-1.5" />
                        </div>
                        <div className="absolute top-1/4 -right-9 z-50 flex bg-[#EED98F] text-black rounded-full px-2.5 py-2 font-bold text-xs xl:text-sm items-center">
                          <TicketPercent size={20} className="me-1.5" /> TVOD
                        </div>
                      </>
                    )}
                    {item.CATCHUP && (
                      <>
                        <div className="bg-white rounded-md text-center space-y-1 px-1.5 py-2 absolute -top-9 -right-8 z-50">
                          <div className="text-black font-[600] text-[12px]">
                            Subscription
                          </div>
                          <div className="bg-[#EAEAFA] text-[9px] text-[#626269] w-full rounded-md px-2 py-2">
                            Coupons Applied for this
                            <p className="text-black font-[600] mt-1 text-sm">
                              30% Off
                            </p>
                          </div>
                          <div className="bg-[#006F42] w-full rounded-md px-2 py-2 text-[11px]">
                            Pay Now
                          </div>
                        </div>
                        <div className="absolute bottom-1/5 -left-6 z-50 flex bg-[#EED98F] text-black rounded-full px-2.5 py-2 font-bold text-[10px] items-center">
                          <TicketPercent size={16} className="me-1.5" /> Apply
                          Coupon
                        </div>
                      </>
                    )}
                    {item.SVODp && (
                      <>
                        <div className="absolute top-5 -left-4 z-50">
                          <Image src={SVODpLeft} alt="SVOD Overlay Left" />
                        </div>
                        <div className="absolute top-0 -right-6 z-50">
                          <Image src={SVODpRight} alt="SVOD Overlay Right" />
                        </div>
                      </>
                    )}
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
          <div
            className="absolute inset-x-0 top-0 h-full z-0 pointer-events-none [--gradient-size:60%_40%] md:[--gradient-size:50%_50%]"
            style={{
              background: `radial-gradient(ellipse var(--gradient-size) at center 110%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
            }}
          />
          <div
            className="absolute inset-x-0 top-0 left-0 h-full -z-10 pointer-events-none [--gradient-size:100px] lg:[--gradient-size:190px]"
            style={{
              background: `radial-gradient(circle var(--gradient-size) at 20%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
            }}
          />
          <div
            className="absolute inset-x-0 top-0 left-0 h-full -z-10 pointer-events-none [--gradient-size:100px] lg:[--gradient-size:190px]"
            style={{
              background: `radial-gradient(circle var(--gradient-size) at 70%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
            }}
          />
        </div>
      </CustomContainer>
      <DynamicWorld />
    </div>
  );
};

export default Exclusive;
