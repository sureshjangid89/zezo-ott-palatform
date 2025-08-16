import BUILTINOTTIMG from "@/assets/images/BuildInOTTimg.png";
import DYNAMICIMGBottom from "@/assets/svg/Exclusive/DYNAMICWORLDBottom.svg";
import DYNAMICIMGBG from "@/assets/svg/Exclusive/DYNAMICWORLDNew.svg";
import ExclusiveImgBottom from "@/assets/svg/Exclusive/ExclusiveImgBottom.svg";
import ExclusiveImgMiddle from "@/assets/svg/Exclusive/ExclusiveImgMiddle.svg";
import ExclusiveImgTop from "@/assets/svg/Exclusive/ExclusiveImgTop.svg";
import CustomContainer from "@/components/CustomContainer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Image from "next/image";

const DynamicWorld = () => {
  return (
    // First Section
    <div
      className="bg-no-repeat xl:bg-contain"
      style={{
        backgroundImage: `url(${DYNAMICIMGBG.src})`,
      }}
    >
      <CustomContainer>
        <div className="subheader-one">
          <p className="2xl:px-50 py-15 lg:px-30 lg:py-25 font-[200]">
            Discover the <span className="font-[700]">Zezo</span> advantage in
            OTT app development. Our comprehensive suite of features empowers
            you to succeed in the{" "}
            <span className="font-[700]">dynamic world of digital</span> media.
          </p>
        </div>
      </CustomContainer>
      {/* Second Section */}
      {/* bg-[#005935] */}
      <div className="relative">
        <Image
          src={ExclusiveImgMiddle}
          className="hidden xl:block w-full"
          alt="Exclusive"
        />
        <div className="absolute inset-0 top-[3px] 2xl:top-[4px] hidden xl:block w-full -translate-y-0 md:-translate-y-1/54 lg:-translate-y-1/9">
          <Image
            src={ExclusiveImgTop}
            draggable={false}
            className="w-full"
            alt="Exclusive"
          />
        </div>
        <CustomContainer className="relative bg-[#005935] xl:bg-transparent xl:absolute z-50 inset-0">
          <div className="grid lg:flex justify-between gap-4 pt-5 lg:pt-10">
            <div className="flex-1/3 self-center">
              <div className="text-[20px] xl:text-[35px] font-[700] leading-8 lg:leading-6 xl:leading-11">
                Extract Unlimited Revenue With Built-In Monetization Models
              </div>
              <p className="text-sm xl:text-lg mt-2 xl:mt-4">
                Monetize your content through a combinations of revenue
                generations mechanisms across Web, Motile & TV
              </p>
              <Accordion type="single" defaultValue="item-1">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    Subscription Video on Demand (SVOD)
                  </AccordionTrigger>
                  <AccordionContent>
                    Charge users a recurring fee (daily, monthly, yearly) to
                    access unlimited premium content. Ideal for loyal audiences
                    and steady revenue.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>
                    Pay-per-View / Transactional VOD (TVOD)
                  </AccordionTrigger>
                  <AccordionContent>
                    Let users rent or buy individual content like movies or
                    events. Great for exclusive releases and one-time revenue.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>
                    Ad-Based Video on Demand (AVOD)
                  </AccordionTrigger>
                  <AccordionContent>
                    Offer free content supported by in-video ads (pre-roll,
                    mid-roll). Monetize every view without charging users.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>
                    Display Ads (AdMob & Custom)
                  </AccordionTrigger>
                  <AccordionContent>
                    Earn revenue through banner ads placed across your app or
                    website. Passive income through impressions and clicks.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger>Custom Display Ads</AccordionTrigger>
                  <AccordionContent>
                    Place brand-specific banners or sponsor promotions within
                    the platform for high-impact visibility and earnings.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-6">
                  <AccordionTrigger>Tips & Donations</AccordionTrigger>
                  <AccordionContent>
                    Enable fans to support creators directly through tips or
                    contributions. Best for creators with a loyal community.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <p className="font-[600] text-lg text-center my-2">
                Generate Revenue from your Content Now
              </p>
            </div>
            <div className="flex-1/3 grid place-items-center">
              <Image src={BUILTINOTTIMG} alt="BuiltInOTTimg" />
            </div>
          </div>
        </CustomContainer>
      </div>
      <div className="relative w-full">
        <div className="absolute w-full -bottom-4 bg-black right-0 h-5 md:h-10 z-20" />
        <Image src={DYNAMICIMGBottom} alt="Exclusive" className="w-full" />
        <div className="absolute inset-0 top-0 h-fit">
          <div className="relative">
            <Image
              src={ExclusiveImgBottom}
              className="w-full h-full"
              alt="Exclusive"
            />
            <div className="relative w-full overflow-hidden pt-[56.25%]">
              <iframe
                className="absolute border top-1 lg:top-3 xl:top-5 left-[calc(50%+4px)] lg:left-[calc(50%+9px)] -translate-x-1/2 w-[54%] md:w-[53.5%] h-[46%] lg:h-[45.2%] 2xl:h-[46%]"
                src={`https://www.youtube.com/embed/Op_UWVBWj3c`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicWorld;
