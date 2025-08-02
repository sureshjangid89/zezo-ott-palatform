import APIIntegrationBG from "@/assets/svg/ApiIntegration/APIIntegrationBG.svg";
import ChennaiCentral from "@/assets/svg/ApiIntegration/ChennaiCentral.svg";
import Conan from "@/assets/svg/ApiIntegration/Conan.svg";
import HeyRam from "@/assets/svg/ApiIntegration/HeyRam.svg";
import LeagueOfGods from "@/assets/svg/ApiIntegration/LeagueOfGods.svg";
import Nezha from "@/assets/svg/ApiIntegration/Nezha.svg";
import SevenSwords from "@/assets/svg/ApiIntegration/SevenSwords.svg";
import AvengersEndgame from "@/assets/svg/AvengersEndgame.svg";
import ChooseThePlan from "@/assets/svg/ChooseThePlan.svg";
import MultiMedia from "@/assets/svg/MultiMedia.svg";
import ZEZOLOGO from "@/assets/svg/ZEZOLOGO.svg";
import QR from "@/assets/svg/zezotvQR.svg";
import ZombieReddy from "@/assets/svg/ZombieReddy.svg";
import CustomContainer from "@/components/CustomContainer";
import IPADANDROID from "@/assets/svg/IpadAndroid.svg";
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
    img: ChennaiCentral,
  },
  {
    name: "Custody",
    img: Conan,
  },
  {
    name: "Mulan",
    img: HeyRam,
  },
  {
    name: "Bhaukaal",
    img: LeagueOfGods,
  },
  {
    name: "Custody",
    img: Nezha,
  },
  {
    name: "Mulan",
    img: SevenSwords,
  },
  {
    name: "Bhaukaal",
    img: ChennaiCentral,
  },
  {
    name: "Custody",
    img: Conan,
  },
  {
    name: "Mulan",
    img: HeyRam,
  },
  {
    name: "Bhaukaal",
    img: LeagueOfGods,
  },
  {
    name: "Custody",
    img: Nezha,
  },
  {
    name: "Mulan",
    img: SevenSwords,
  },
];

const APIIntegration = () => {
  const basis = "grid justify-center sm:basis-1/2 md:basis-1/3 lg:basis-1/6";

  return (
    <div
      className="w-full bg-no-repeat"
      style={{
        backgroundImage: `url(${APIIntegrationBG.src})`,
        backgroundSize: "100%, 100%",
      }}
    >
      <CustomContainer>
        <div className="subheader-one mt-6 lg:mt-10">
          <div className="text-lg lg:text-xl">API Integration:</div>
          <div className="mt-3 lg:mt-5 text-left md:text-center space-y-2 md:space-y-0">
            <p>
              <span className="font-[700]">Payment Gateway Integration</span> :
              Safely accept payments for{" "}
              <span className="font-[700]">subscriptions, rentals,</span> and
              purchases.
            </p>
            <p>
              Email and SMS Integration: Keep{" "}
              <span className="font-[700]">users informed</span> and engaged
              through timely notifications.
            </p>
            <p className="">
              {" "}
              <span className="font-[700]">WhatsApp Integration</span>: Elevate
              user engagement and support by integrating with{" "}
              <span className="font-[700]">WhatsApp</span>.
            </p>
          </div>
          <div className="py-10 md:py-20 relative">
            <Image
              src={ChooseThePlan}
              alt="Choose The Plan"
              className="mx-auto w-[80%] border"
            />
            <div
              className="absolute inset-x-0 top-0 h-full -z-10 pointer-events-none transition-all duration-300
               [--gradient-size:50%_50%] md:[--gradient-size:50%_50%]"
              style={{
                background: `radial-gradient(ellipse var(--gradient-size) at center, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
              }}
            />
          </div>
        </div>
      </CustomContainer>
      <CustomContainer margin={false}>
        <div className="subheader-one mt-8 lg:mt-15">
          <div className="mx-3 lg:mx-8 2xl:mx-2">
            <div className="text-xl lg:text-2xl">
              MULTI - DEVICE AVAILABILITY
            </div>
            <div className="mt-3 lg:mt-5 text-left md:text-center space-y-2 md:space-y-0">
              <p className="px-0 md:px-50">
                ENJOY <span className="font-[700]">ZEZO</span> ON IOS AND{" "}
                <span className="font-[700]">ANDROID PHONES</span> AND{" "}
                <span className="font-[700]">
                  TABLETS, WEB BROWSERS, APPLE TV, ANDROID TV,
                </span>{" "}
                AND <span className="font-[700]">SMART TV</span> FOR SEAMLESS
                STREAMING ACROSS{" "}
                <span className="font-[700]">ALL YOUR FAVORITE DEVICES</span>.
              </p>
            </div>
          </div>
          <div className="py-10 relative h-fit">
            <Image src={MultiMedia} alt="Multi Media" className="shadow-lg" />
            <Carousel className="absolute bottom-0 translate-y-1/6 z-10">
              <CarouselContent className="pl-[10%]">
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
          </div>
          <div className="py-80 relative mx-3 lg:mx-8 2xl:mx-2">
            <div className="p-2 border rounded-sm w-fit relative z-0">
              <div className="shadow-[0px_0px_100px_10px_#055835] w-fit">
                <span className="absolute -top-12 left-0 tracking-[0.2em] text-lg before:content-[''] before:w-[300px] before:absolute before:-right-40 before:translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
                  Smart TVS & Apple TV and Android TV
                </span>
                <Image src={AvengersEndgame} alt="Avengers Endgame" />
              </div>
            </div>
            <div className="relative z-0">
              <div className="w-full relative z-0">
                <div className="absolute -top-1/2 translate-y-1/3 right-40 text-lg">
                  <div>
                    <div className="text-[#00ff99] ">
                      TV CONNECTION SUCCESSFUL
                    </div>
                    <div className="grid place-items-center w-full rounded-sm pt-4">
                      {/* <div
                        // style={{
                        //   WebkitTextStrokeWidth: "8px",
                        //   WebkitTextStrokeColor: "rgba(0, 0, 0, 1)",
                        // }}
                        className="text-[#00ff99] p-2 w-fit rounded-sm text-[90px] font-bold tracking-[-0.3em] leading-25"
                      >
                        ZEZO
                      </div> */}
                      <Image src={ZEZOLOGO} alt="Zezo Logo" />
                      <div className="pt-4">
                        You can Start using <br /> ZEZO on your TV
                      </div>
                    </div>
                  </div>
                </div>
                <Image
                  src={ZombieReddy}
                  alt="Zombie Reddy"
                  className="-mt-[10%] ml-[25%] w-fit z-10 border rounded-sm p-2"
                />
              </div>
              <div className="absolute bottom-0 left-15 z-10 grid place-items-center border space-y-8 bg-black w-fit py-8 px-2">
                <div>
                  <span>Scan the QR below to continue.</span>
                </div>
                <Image src={QR} alt="QR for zezotv" />
                <div className="leading-5">
                  Go to{" "}
                  <a className="text-[#00D27F]" href="https://zezosoft.com/">
                    zezo.com/TV
                  </a>
                  <br /> from your device
                </div>
              </div>
              <div
                className="absolute inset-0 bottom-0 right-0 -z-10"
                style={{
                  background: `radial-gradient(circle 400px at 80%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
                }}
              />
              <div
                className="absolute inset-0 bottom-0 left-30 -z-10"
                style={{
                  background: `radial-gradient(circle 300px at 20%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
                }}
              />
            </div>
          </div>
        </div>
      </CustomContainer>
      <CustomContainer>
        <div className="py-10">
          <div className="border rounded-xs w-fit relative z-0">
            <span className="absolute tracking-[0.2em] -top-12 left-0 text-lg before:content-[''] before:w-full before:absolute before:-right-[calc(50%+20px)] before:translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
              IPAD AND ANDROID TABLETS
            </span>
            <span className="absolute tracking-[0.2em] rotate-90 -right-20 text-lg before:content-[''] before:w-full before:absolute before:-right-[calc(50%+20px)] before:translate-x-1/2 before:top-1/2  before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
              VERTICAL
            </span>
            <Image src={IPADANDROID} alt="Ipad and Android" />
          </div>
        </div>
      </CustomContainer>
    </div>
  );
};

export default APIIntegration;
