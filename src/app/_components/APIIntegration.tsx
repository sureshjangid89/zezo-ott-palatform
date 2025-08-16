// import IPADANDROID from "@/assets/svg/IpadAndroid.svg";
import AdminDarshoo from "@/assets/svg/AdminDarshoo.svg";
// import AdminDarshoo from "@/assets/images/AdminDarshoo.png";
import IPADANDROID from "@/assets/images/IpadAndroid.png";
import APPLETV from "@/assets/images/AppleTV.png";
import EpisodesScreenOld from "@/assets/images/EpisodesScreen.png";
import MOBILE from "@/assets/images/Mobile.png";
import ZombieReddy from "@/assets/images/ZombieReddy.jpg";
import TextIcons from "@/assets/svg/AboutImgTextIcons.svg";
import ANDROIDTV from "@/assets/svg/ANDROIDTV.svg";
import APIIntegrationBG from "@/assets/svg/ApiIntegration/APIIntegrationBG.png";
import ChennaiCentral from "@/assets/images/MultiMedia/ChennaiCentral.png";
import Conan from "@/assets/images/MultiMedia/Conan.png";
import HeyRam from "@/assets/images/MultiMedia/Comrade.png";
import LeagueOfGods from "@/assets/images/MultiMedia/LeagueOfGods.png";
import Nezha from "@/assets/images/MultiMedia/Nezha.png";
import SevenSwords from "@/assets/images/MultiMedia/SevenSwords.png";
import AvengersEndgame from "@/assets/svg/AvengersEndgame.svg";
import ChooseThePlan from "@/assets/svg/ChooseThePlan.svg";
import IOSAndAndroidBG from "@/assets/svg/IOSAndAndroidBG.svg";
import ANDROID from "@/assets/svg/IosAndroid/ANDROID.svg";
import DownloadBubble from "@/assets/images/DownloadBubble.png";
import EpisodesScreen from "@/assets/images/EpisodesScreenTop.png";
import IOS from "@/assets/images/IOS.png";
import MultiMedia from "@/assets/images/MultiMedia.png";
import ZEZOLOGO from "@/assets/svg/ZEZOLOGO.svg";
import QR from "@/assets/svg/zezotvQR.svg";
import CustomContainer from "@/components/CustomContainer";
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
    name: "ChennaiCentral",
    img: ChennaiCentral,
  },
  {
    name: "Conan",
    img: Conan,
  },
  {
    name: "HeyRam",
    img: HeyRam,
  },
  {
    name: "LeagueOfGods",
    img: LeagueOfGods,
  },
  {
    name: "Nezha",
    img: Nezha,
  },
  {
    name: "SevenSwords",
    img: SevenSwords,
  },
  {
    name: "ChennaiCentral",
    img: ChennaiCentral,
  },
  {
    name: "Conan",
    img: Conan,
  },
  {
    name: "HeyRam",
    img: HeyRam,
  },
  {
    name: "LeagueOfGods",
    img: LeagueOfGods,
  },
  {
    name: "Nezha",
    img: Nezha,
  },
  {
    name: "SevenSwords",
    img: SevenSwords,
  },
];

const APIIntegration = () => {
  // const basis = "grid justify-center sm:basis-1/2 md:basis-1/3 lg:basis-1/6";
  const basisMultiMedia = "grid justify-center basis-1/3 lg:basis-1/6";

  return (
    <div
      className="w-full bg-[#050302] bg-no-repeat pt-10"
      style={{
        backgroundImage: `url(${APIIntegrationBG.src})`,
        backgroundSize: "100%, 100%",
      }}
    >
      <CustomContainer>
        <div className="subheader-one mt-6 md:mt-10">
          <div className="text-lg lg:text-xl font-[700]">API Integration:</div>
          <div className="mt-3 lg:mt-5 font-[200] text-left md:text-center space-y-2 md:space-y-0">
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
              className="mx-auto w-[80%] border shadow-[0px_0px_50px_10px_rgba(0,111,66,0.25)] md:shadow-[0px_0px_60px_50px_rgba(0,111,66,0.25)]"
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
            <div className="text-xl lg:text-2xl font-bold">
              MULTI - DEVICE AVAILABILITY
            </div>
            <div className="mt-3 font-[200] lg:mt-5 text-left md:text-center space-y-2 md:space-y-0">
              <p className="px-0 md:px-30">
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
            <div className="relative w-[80%] xl:w-fit my-10">
              <span className="block lg:hidden text-xs mb-4 font-[300]">
                WEB BROWSERS & RESPONSIVE
              </span>
              <Image
                src={MultiMedia}
                alt="Multi Media"
                className="shadow-[0_0_70px_30px_rgba(0,0,0,0.25)]"
              />
              <span className="hidden font-[500] lg:block absolute tracking-[0.2em] rotate-90 translate-x-1/2 top-1/4 -right-5 xl:-right-10 -translate-y-1/2 text-md xl:text-lg before:content-[''] before:w-1/2 before:absolute before:left-[calc(100%+20px)] before:top-1/2 before:translate-y-1/2 before:h-[1px] before:bg-white before:rounded-full">
                WEB BROWSERS & RESPONSIVE
              </span>
            </div>
            <Carousel className="absolute bottom-0 translate-y-1/3 z-10">
              <span className="absolute sm:text-lg left-1/9 top-1/6 md:top-1/10 font-[600]">
                Continue Watching
              </span>
              <CarouselContent className="pl-[10%]">
                {CarouselData.map((item, index) => (
                  <CarouselItem
                    key={index}
                    className={`${basisMultiMedia} py-20 select-none`}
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
          <div className="pt-30 pb-20 md:py-50 relative mx-3 lg:mx-8 2xl:mx-2">
            <div className="lg:p-2 border rounded-sm w-fit relative z-0">
              <div className="shadow-[0px_0px_40px_4px_#055835] xl:shadow-[0px_0px_70px_10px_#055835] w-fit">
                <span className="absolute -top-8 font-[500] md:-top-12 left-0 tracking-[0.2em] lg:text-lg before:content-[''] before:w-[300px] before:lg:absolute before:-right-40 before:translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
                  Smart TVS & Apple TV and Android TV
                </span>
                <Image src={AvengersEndgame} alt="Avengers Endgame" />
              </div>
            </div>
            <div className="relative z-0">
              <div className="md:flex xl:block md:my-5 xl:my-0 w-full relative z-0">
                <div className="bg-black/70 w-fit px-5 xl:px-0 mx-auto xl:mx-0 xl:bg-transparent py-10 xl:py-0 xl:absolute xl:-top-1/2  xl:translate-x-1/2 2xl:translate-x-1 xl:translate-y-1/2 right-1/8 2xl:right-1/6 text-lg">
                  <div>
                    <div className="text-[#006F42] font-[500] text-sm lg:text-lg">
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
                      <Image
                        src={ZEZOLOGO}
                        alt="Zezo Logo"
                        className="w-30 lg:w-auto"
                      />
                      <div className="pt-4 text-xs lg:text-md">
                        You can Start using <br /> ZEZO on your TV
                      </div>
                    </div>
                  </div>
                </div>
                <Image
                  src={ZombieReddy}
                  alt="Zombie Reddy"
                  className="xl:-mt-[10%] md:w-[80%] xl:w-auto mx-auto xl:mx-0 xl:ml-[25%] z-10 border rounded-sm xl:p-2"
                />
              </div>
              <div className="absolute mt-6 mx-auto xl:mt-0 xl:mx-0 bottom-0 right-1/2 xl:left-15 z-10 grid place-items-center border space-y-8 bg-black w-fit py-8 px-2">
                <div>
                  <span>Scan the QR below to continue.</span>
                </div>
                <Image
                  src={QR}
                  alt="QR for zezotv"
                  className="w-30 lg:w-auto"
                />
                <div className="leading-5">
                  Go to{" "}
                  <a className="text-[#006F42]" href="https://zezosoft.com/">
                    zezo.com/TV
                  </a>
                  <br /> from your device
                </div>
              </div>
              <div
                className="absolute hidden md:block inset-0 bottom-0 left-30 -z-10"
                style={{
                  background: `radial-gradient(circle 200px at 20%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
                }}
              />
              <div
                className="absolute hidden md:block inset-0 bottom-0 right-0 -z-10"
                style={{
                  background: `radial-gradient(circle 300px at 80%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
                }}
              />
            </div>
          </div>
        </div>
      </CustomContainer>
      <CustomContainer>
        <div className="pb-10 lg:py-40 relative space-y-5 lg:space-y-0">
          <div className="relative z-0 inline-block">
            {/* IPAD AND ANDROID TABLETS */}
            <span className="lg:absolute tracking-[0.2em] -top-12 left-0 text-xs lg:text-lg before:content-[''] before:w-full before:lg:absolute before:-right-[calc(50%+20px)] before:translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
              IPAD AND ANDROID TABLETS{" "}
              <span className="block lg:hidden ">(VERTICAL)</span>
            </span>

            {/* Image */}
            <Image
              src={IPADANDROID}
              className="border rounded-xs w-fit mt-2 lg:mt-0"
              alt="Ipad and Android"
            />

            <span className="hidden lg:block absolute tracking-[0.2em] rotate-90 top-1/3 -right-24 -translate-y-1/2 text-xs lg:text-lg before:content-[''] before:w-full before:absolute before:-left-[calc(100%+20px)] before:top-1/2 before:-translate-y-1/2 before:h-[1px] before:bg-white before:rounded-full">
              VERTICAL
            </span>
            {/* VERTICAL on right side */}
          </div>

          <div className="lg:absolute bottom-0 right-0 z-0">
            <span className="hidden lg:block lg:absolute tracking-[0.2em] -top-12 right-0 text-xs lg:text-lg before:content-[''] before:w-full before:lg:absolute before:-left-[calc(50%+20px)] before:-translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
              LANDSCAPE
            </span>
            <span className="block lg:hidden tracking-[0.2em] text-xs">
              (LANDSCAPE)
            </span>
            <Image
              src={AdminDarshoo}
              className="border rounded-xs w-fit mt-2 lg:mt-0"
              alt="Darshoo Admin Panel"
            />
          </div>
        </div>
      </CustomContainer>
      <div
        className="w-full bg-[#050302] bg-no-repeat lg:mt-10"
        style={{
          backgroundImage: `url(${IOSAndAndroidBG.src})`,
          backgroundSize: "100%, 100%",
        }}
      >
        <CustomContainer margin={false} className="z-10 relative">
          <div className="pt-10 lg:py-20">
            <div className="flex items-center justify-center w-full text-white tracking-widest">
              <div className="ms-3 flex-grow border-t border-white/80"></div>
              <span className="px-4 lg:text-lg uppercase tracking-[0.2em]">
                iOS and Android Mobile
              </span>
              <div className="me-3 flex-grow border-t border-white/80"></div>
            </div>
            <div className="pt-20 lg:py-20 grid grid-cols-1 lg:grid-cols-2 relative w-full">
              <div className="lg:ml-10 pt-20 lg:py-0 self-center z-20 order-1 lg:order-0">
                <div className="mx-auto lg:ml-3 xl:ml-10 mb-5 xl:text-lg font-[700] leading-6 text-center uppercase w-fit grid xl:place-items-center">
                  <span>We Support</span>
                  <span>All the Platform</span>
                </div>
                <Image
                  src={DownloadBubble}
                  className="w-[50%] md:w-[40%] mx-auto lg:mx-0 xl:w-auto"
                  alt="DownloadBubble"
                />
              </div>
              <div className="mx-auto space-y-20 lg:space-y-0 order-0 lg:order-1">
                <div className="mx-3 lg:mx-8 xl:mx-2">
                  <div className="border mx-auto rounded-xs w-fit relative z-0">
                    <span className="absolute tracking-[0.2em] -top-12 right-1/6 text-lg before:content-[''] before:w-full before:absolute before:-right-[calc(50%+20px)] before:translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
                      iOS
                    </span>
                    <span className="absolute tracking-[0.2em] rotate-90 top-1/2 leading-0 w-1/2 -right-1/3 text-lg before:content-[''] before:w-full before:lg:absolute before:-left-[calc(50%+20px)] before:-translate-x-1/2 before:top-1/2  before:-translate-y-1/2 before:h-[1px] before:bg-white before:rounded-full"></span>
                    <Image src={IOS} alt="IOS" />
                  </div>
                </div>
                <div className="lg:absolute w-full top-1/4 left-0">
                  <div className="mx-3 lg:mx-8 xl:mx-2">
                    <div className="border z-10 mx-auto rounded-xs w-fit relative">
                      <span className="absolute tracking-[0.2em] -top-12 left-0 text-lg before:content-[''] before:w-full before:absolute before:-right-[calc(50%+20px)] before:translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
                        ANDROID
                      </span>
                      <span className="absolute tracking-[0.2em] rotate-90 bottom-60 leading-0 w-full -left-1/2 -translate-x-15 text-lg before:content-[''] before:w-full before:absolute before:-left-[calc(50%+20px)] before:-translate-x-1/2 before:top-1/2  before:-translate-y-1/2 before:h-[1px] before:bg-white before:rounded-full"></span>
                      <Image src={ANDROID} alt="ANDROID" />
                    </div>
                  </div>
                  <div className="hidden xl:block border-t border-l lg:border-l-0 2xl:border-l border-r border-b lg:me-15 rounded-xs w-fit relative lg:-mt-[20%] z-0">
                    <Image src={EpisodesScreen} alt="EpisodesScreen" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CustomContainer>
        <CustomContainer className="pt-20 xl:pt-80 relative z-0">
          <div className="text-center">
            <div>
              <div className="text-[20px] leading-6 md:text-[35px] xl:text-[58px] font-[700] md:leading-10 lg:leading-15 xl:leading-20">
                USER-FRIENDLY INTERFACE EXPERIENCE
                <div
                  className="absolute top-0 left-0 w-full h-full -z-20"
                  style={{
                    background: `radial-gradient(ellipse 40% 20% at 50% 20%, #00FF9950 0%, rgba(241, 109, 15, 0) 100%)`,
                  }}
                />
              </div>
              <div className="mt-4 text-xs md:text-sm xl:text-lg leading-6 lg:px-30 xl:leading-8">
                DISCOVER A USER-FRIENDLY INTERFACE WITH INTUITIVE NAVIGATION,
                PERSONALIZED RECOMMENDATIONS, AND EASY-TO-USE SEARCH
                FUNCTIONALITY, ENSURING A SEAMLESS AND ENJOYABLE VIEWING
                EXPERIENCE.
              </div>
              <div className="text-lg mt-14 xl:mt-20 tracking-[0.6em]">
                P L A Y E R
              </div>
              <div className="mt-10 w-full z-0 relative">
                <div className="tracking-[0.2em] text-xs lg:text-lg">
                  MOBILE
                </div>
                <Image
                  src={MOBILE}
                  className="mx-auto border xl:mt-5"
                  alt="MOBILE"
                />
              </div>
              <div className="mt-2 flex justify-between gap-4 relative xl:-mt-[2%] -z-10">
                <div className="relative">
                  <span className="xl:absolute tracking-[0.2em] -top-12 left-1/4 text-xs lg:text-lg before:content-[''] before:w-full before:xl:absolute before:-left-[calc(50%+20px)] before:-translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
                    SMART TV
                  </span>
                  <Image
                    className="h-full bg-black border"
                    src={EpisodesScreenOld}
                    alt="EpisodesScreen"
                  />
                </div>
                <div className="relative">
                  <span className="xl:absolute tracking-[0.2em] -top-12 right-1/4 text-xs lg:text-lg before:content-[''] before:w-full before:xl:absolute before:-right-[calc(50%+20px)] before:translate-x-1/2 before:top-1/2 before:-translate-y-1/2 before:h-[1.5px] before:bg-white before:rounded-full">
                    ANDROID TV
                  </span>
                  <Image
                    className="h-full bg-black border"
                    src={ANDROIDTV}
                    alt="ANDROID"
                  />
                </div>
              </div>
              <div className="w-full relative mt-10 xl:-mt-[1%] -z-20">
                <span className="xl:absolute tracking-[0.2em] rotate-90 top-1/4 leading-0 w-1/2 right-14 text-xs lg:text-lg before:content-[''] before:w-1/4 before:xl:absolute before:right-5 before:-translate-x-1/2 before:top-1/2 before:h-[1px] before:bg-white before:rounded-full">
                  APPLE TV
                </span>
                <Image src={APPLETV} className="mx-auto border" alt="APPLETV" />
              </div>
            </div>
            <div className="mt-10 text-xs xs:text-sm lg:text-[16px] 2xl:text-lg lg:px-30 font-[200] md:font-[400] leading-5 lg:leading-6 xl:leading-7">
              <span className="text-[#006F42]">AT ZEZO</span>, WE ARE COMMITTED
              TO HELPING YOU CREATE A POWERFUL, USER-FRIENDLY, AND{" "}
              <span className="text-[#006F42]">
                REVENUE-GENERATING OTT PLATFORM
              </span>
              . PARTNER WITH US AND UNLOCK THE FULL POTENTIAL OF YOUR DIGITAL
              CONTENT. ELEVATE YOUR STREAMING EXPERIENCE WITH{" "}
              <span className="text-[#006F42]">ZEZO</span> TODAY!
            </div>
            <Image
              src={TextIcons}
              width={400}
              className="mx-auto mt-10 w-[50%] lg:w-auto"
              alt="About Project Text Icons"
            />
          </div>
        </CustomContainer>
      </div>
      {/* <Image className="w-full" src={FOOTER} alt="FOOTER" /> */}
    </div>
  );
};

export default APIIntegration;
