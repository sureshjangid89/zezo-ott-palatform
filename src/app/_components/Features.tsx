import Bhaukaal from "@/assets/svg/Features/Bhaukaal.svg";
import Custody from "@/assets/svg/Features/Custody.svg";
import Mulan from "@/assets/svg/Features/Mulan.svg";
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
    name: "Bhaukaal",
    img: Bhaukaal,
  },
  {
    name: "Custody",
    img: Custody,
  },
  {
    name: "Mulan",
    img: Mulan,
  },
  {
    name: "Bhaukaal",
    img: Bhaukaal,
  },
  {
    name: "Custody",
    img: Custody,
  },
  {
    name: "Mulan",
    img: Mulan,
  },
];

const Features = () => {
  const basis = "grid justify-center sm:basis-1/2 md:basis-1/3 lg:basis-1/3";

  return (
    <CustomContainer className="relative" margin={false}>
      <div className="subheader-one space-y-1 mx-3 lg:mx-8 2xl:mx-2">
        <div
          className="absolute inset-x-0 top-0 h-full -z-10 pointer-events-none transition-all duration-300 
             [--gradient-size:60%_40%] md:[--gradient-size:35%_40%]"
          style={{
            background: `radial-gradient(ellipse var(--gradient-size) at center 0%, #00FF9950 0%, rgba(241, 109, 15, 0) 100%)`,
          }}
        />

        <div className="header-one my-8 lg:my-10 pt-5 md:pt-10">Features</div>
        <p className="font-[700]">Multiple Monetization Models:</p>
        <p>
          SVOD{" "}
          <span className="font-[700]">(Subscription Video on Demand),</span>{" "}
          TVOD{" "}
          <span className="font-[700]">(Transactional Video on Demand),</span>{" "}
          AVOD <span className="font-[700]">(Advertising Video on Demand)</span>{" "}
          Personalized Ad Network.
        </p>
      </div>
      <Carousel>
        <CarouselContent className="pr-[15%]">
          {CarouselData.map((item, index) => (
            <CarouselItem key={index} className={`${basis} py-20 select-none`}>
              <div className="relative">
                <Image src={item.img} alt={item.name} />
                <span className="font-[700] text-[100px] lg:text-[184px] absolute -left-15 inset-y-full leading-0">
                  {index + 1}
                </span>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </CustomContainer>
  );
};

export default Features;
