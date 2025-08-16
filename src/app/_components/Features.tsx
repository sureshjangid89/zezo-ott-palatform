import DragDrop from "@/assets/svg/Features/DragDrop.svg";
import ProfileName from "@/assets/svg/Features/ProfileName.svg";
import Subtitles from "@/assets/svg/Features/Subtitles.svg";
import GEO from "@/assets/svg/Features/GEO.svg";
import Content from "@/assets/svg/Features/Content.svg";
import RoleName from "@/assets/svg/Features/RoleName.svg";
import FeaturesBG from "@/assets/svg/Features/FeaturesBG.svg";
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
    name: "DragDrop",
    img: DragDrop,
  },
  {
    name: "RoleName",
    img: RoleName,
  },
  {
    name: "ProfileName",
    img: ProfileName,
  },
  {
    name: "Subtitles",
    img: Subtitles,
  },
  {
    name: "GEO Location",
    img: GEO,
  },
  {
    name: "Content Partner",
    img: Content,
  },
];

const Features = () => {
  const basis = "grid justify-center sm:basis-1/2 md:basis-1/3 lg:basis-1/3";

  return (
    <CustomContainer className="relative" margin={false}>
      <div className="space-y-1 mx-3 lg:mx-8 2xl:mx-2">
        <div
          className="absolute inset-x-0 top-0 h-full -z-10 pointer-events-none transition-all duration-300 
             [--gradient-size:60%_40%] md:[--gradient-size:35%_40%]"
          style={{
            background: `radial-gradient(ellipse var(--gradient-size) at center 0%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
          }}
        />

        <div className="header-one my-8 lg:my-10 pt-5 md:pt-10">Features</div>
        <p className="font-[700] text-center">
          Multiple Monetization Models:
        </p>
        <div className="grid md:flex justify-around gap-6 mt-5">
          <p className="text-center">
            SVOD
            <br />
            <span className="font-[700]">(Subscription Video on Demand)</span>
          </p>
          <p className="text-center">
            TVOD
            <br />
            <span className="font-[700]">(Transactional Video on Demand)</span>
          </p>
          <p className="text-center">
            AVOD
            <br />
            <span className="font-[700]">(Advertising Video on Demand)</span>
          </p>
        </div>
        <div className="text-sm mt-10 text-center font-[200]">Personalized Ad Network.</div>
      </div>
      <div
        className="relative bg-no-repeat bg-center bg-contain"
        style={{ backgroundImage: `url(${FeaturesBG.src})` }}
      >
        <div
          className="absolute inset-0 top-0 h-full -z-10 pointer-events-none [--gradient-size:100px] lg:[--gradient-size:150px]"
          style={{
            background: `radial-gradient(circle var(--gradient-size) at 20%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
          }}
        />
        <div
          className="absolute inset-0 top-0 h-full -z-10 pointer-events-none [--gradient-size:100px] lg:[--gradient-size:150px]"
          style={{
            background: `radial-gradient(circle var(--gradient-size) at 55%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
          }}
        />
        <div
          className="absolute inset-0 top-0 h-full -z-10 pointer-events-none [--gradient-size:100px] lg:[--gradient-size:150px]"
          style={{
            background: `radial-gradient(circle var(--gradient-size) at 80%, #055835 0%, rgba(241, 109, 15, 0) 100%)`,
          }}
        />
        <Carousel>
          <CarouselContent className="ml-[10%] pr-[25%]">
            {CarouselData.map((item, index) => (
              <CarouselItem
                key={index}
                className={`${basis} py-20 mx-5 select-none`}
              >
                <div className="relative">
                  <Image src={item.img} alt={item.name} />
                  <span className="font-[700] text-[100px] lg:text-[184px] absolute -left-8 inset-y-full leading-0 drop-shadow-[0_8px_6px_rgba(0,0,0,0.6)]">
                    {index + 1}
                  </span>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </CustomContainer>
  );
};

export default Features;
