import AVOD from "@/assets/svg/Exclusive/AVOD.svg";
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
import HYBRID from "@/assets/svg/Exclusive/HYBRID.svg";
// import SVOD from "@/assets/svg/Exclusive/SVOD.svg";
import TVOD from "@/assets/svg/Exclusive/TVOD.svg";
import DynamicWorld from "./DynamicWorld";

const Exclusive = () => {
  const basis = "grid justify-center sm:basis-1/2 md:basis-1/3 lg:basis-1/5";

  return (
    <div>
      <CustomContainer margin={false}>
        <div className="subheader-one mx-3 lg:mx-8 2xl:mx-2">
          <h2 className="header-one text-primary-kolar">EXCLUSIVE CONTENTS</h2>
          <div className="mt-3 lg:mt-5 space-y-1 lg:space-y-0 lg:flex gap-10">
            <p className="text-left lg:text-right font-[300]">
              we specialize in crafting cutting-edge OTT (Over-The-Top) app
              solutions that redefine the way you deliver and manage content.
            </p>
            <p className="text-left font-[300]">
              Our holistic approach to app development covers a wide range of
              features to ensure your success in the ever-evolving digital media
              landscape.
            </p>
          </div>
        </div>
        <div
          className="relative py-10  lg:py-40 bg-contain bg-no-repeat"
          style={{ backgroundImage: `url(${EXCLUSIVECONTENTBG.src})` }}
        >
          <Carousel className="select-none z-50">
            <CarouselContent>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={AVOD} alt="AVOD" />
                </div>
              </CarouselItem>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={TVOD} alt="TVOD" />
                </div>
              </CarouselItem>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={HYBRID} alt="HYBRID" />
                </div>
              </CarouselItem>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={AVOD} alt="AVOD" />
                </div>
              </CarouselItem>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={HYBRID} alt="HYBRID" />
                </div>
              </CarouselItem>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={AVOD} alt="AVOD" />
                </div>
              </CarouselItem>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={TVOD} alt="TVOD" />
                </div>
              </CarouselItem>
              <CarouselItem className={`${basis}`}>
                <div>
                  <Image src={HYBRID} alt="HYBRID" />
                </div>
              </CarouselItem>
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
