import CustomFeatures from "@/assets/images/CustomFeaturesNew.png";
import DogInFeatures from "@/assets/svg/DogInFeatures.svg";
import CustomContainer from "@/components/CustomContainer";

import Adipurush from "@/assets/images/Adipurush.png";
import Jawan from "@/assets/images/Jawan.png";
import Super30 from "@/assets/images/Super30.png";

import EngageUser from "@/assets/svg/EngageUser.svg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

const CarouselData = [
  {
    name: "Bhaukaal",
    img: Adipurush,
  },
  {
    name: "Custody",
    img: Jawan,
  },
  {
    name: "Mulan",
    img: Super30,
  },
  {
    name: "Bhaukaal",
    img: Adipurush,
  },
  {
    name: "Custody",
    img: Jawan,
  },
  {
    name: "Mulan",
    img: Super30,
  },
  {
    name: "Bhaukaal",
    img: Adipurush,
  },
  {
    name: "Custody",
    img: Jawan,
  },
  {
    name: "Mulan",
    img: Super30,
  },
  {
    name: "Bhaukaal",
    img: Adipurush,
  },
  {
    name: "Custody",
    img: Jawan,
  },
  {
    name: "Mulan",
    img: Super30,
  },
];

const BeautifullyDesigned = () => {
  const basis = "grid md:justify-center basis-1/2 md:basis-1/4 lg:basis-1/5";

  return (
    <div
      className="bg-no-repeat"
      style={{ backgroundImage: `url(${EngageUser.src})`, backgroundSize: "100%, 100%" }}
    >
      <CustomContainer margin={false}>
        <div className="text-sm xl:text-lg md:text-center uppercase">
          <p className="lg:px-35 mx-3 lg:mx-8 2xl:mx-2 pt-5 lg:pt-10 font-[200]">
            Engage users with{" "}
            <span className="font-[700]">beautifully designed</span>,
            feature-rich mobile apps.Unlock{" "}
            <span className="font-[700]">the potential</span> of the two largest{" "}
            <span className="font-[700]">mobile platforms</span> on the planet.
          </p>
          <div className="relative my-8">
            <div className="relative mx-3 md:mx-auto w-fit">
              <Image
                src={CustomFeatures}
                className="mx-auto shadow-[0px_0px_50px_10px_rgba(0,111,66,0.25)]"
                alt="Custom Features"
              />
              <div className="border absolute w-full h-full bottom-full translate-y-[100%] rounded-md z-20 pointer-events-none" />
              <div className="absolute -top-8 left-0 w-1/2 h-[1px] bg-white" />
              <div className="hidden md:block absolute top-30 rotate-90 -left-35 w-1/2 h-[1px] bg-white" />
            </div>
            <Carousel className="absolute bottom-1/6 xl:bottom-1/7 translate-y-1/5 lg:translate-y-1/7 left-0 z-10">
              <CarouselContent className="lg:pr-[15%]">
                {CarouselData.map((item, index) => (
                  <CarouselItem
                    key={index}
                    className={`${basis} py-20 select-none`}
                  >
                    <div className="relative">
                      <Image src={item.img} alt={item.name} className="" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
            <div className="absolute top-0 z-0 right-0 w-1/3 xl:w-auto">
              <Image
                src={DogInFeatures}
                alt="Dog In Features"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </CustomContainer>
    </div>
  );
};

export default BeautifullyDesigned;
