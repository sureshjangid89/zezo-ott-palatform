import CustomFeatures from "@/assets/images/CustomFeatures.png";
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
  const basis = "grid justify-center sm:basis-1/2 md:basis-1/3 lg:basis-1/6";

  return (
    <div
      className="bg-no-repeat bg-cover"
      style={{ backgroundImage: `url(${EngageUser.src})` }}
    >
      <CustomContainer margin={false}>
        <div className="subheader-one">
          <p className="md:px-50 mx-3 lg:mx-8 2xl:mx-2 py-5 lg:py-10">
            Engage users with{" "}
            <span className="font-[700]">beautifully designed</span>,
            feature-rich mobile apps.Unlock{" "}
            <span className="font-[700]">the potential</span> of the two largest{" "}
            <span className="font-[700]">mobile platforms</span> on the planet.
          </p>
          <div className="relative">
            <Image
              src={CustomFeatures}
              className="mx-auto"
              alt="Custom Features"
            />
            <Carousel className="absolute top-1/2 -translate-y-1/20 lg:top-1/2 left-0 z-10">
              <CarouselContent className="lg:pr-[15%]">
                {CarouselData.map((item, index) => (
                  <CarouselItem
                    key={index}
                    className={`${basis} py-20 select-none`}
                  >
                    <div className="relative">
                      <Image
                        src={item.img}
                        alt={item.name}
                        className="w-50 lg:w-auto"
                      />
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
