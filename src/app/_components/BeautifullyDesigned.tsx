import CustomFeatures from "@/assets/svg/CustomFeatures.svg";
import DogInFeatures from "@/assets/svg/DogInFeatures.svg";
import CustomContainer from "@/components/CustomContainer";
import Image from "next/image";

const BeautifullyDesigned = () => {
  return (
    <CustomContainer margin={false}>
      <div className="subheader-one">
        <p className="md:px-50 mx-3 lg:mx-8 2xl:mx-2 py-5 lg:py-10">
          Engage users with{" "}
          <span className="font-[700]">beautifully designed</span>, feature-rich
          mobile apps.Unlock <span className="font-[700]">the potential</span>{" "}
          of the two largest{" "}
          <span className="font-[700]">mobile platforms</span> on the planet.
        </p>
        <div className="relative">
          <Image src={CustomFeatures} alt="Custom Features" />
          <div className="absolute top-0 right-0 w-1/3 xl:w-auto">
            <Image src={DogInFeatures} alt="Dog In Features" />
          </div>
        </div>
      </div>
    </CustomContainer>
  );
};

export default BeautifullyDesigned;
