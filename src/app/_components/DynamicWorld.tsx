import BUILTINOTTIMG from "@/assets/svg/BuildInOTTimg.svg";
import BUILTINBGONE from "@/assets/svg/BuiltInBGOne.svg";
import DYNAMICIMGBG from "@/assets/svg/Exclusive/DYNAMICWORLD.svg";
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
      className="bg-no-repeat"
      style={{
        backgroundImage: `url(${DYNAMICIMGBG.src})`,
        backgroundSize: "100%, 100%",
      }}
    >
      <CustomContainer>
        <div className="subheader-one">
          <p className="2xl:px-50 py-30">
            Discover the Zezo advantage in OTT app development. Our
            comprehensive suite of features empowers you to succeed in the{" "}
            <span className="font-[700]">dynamic world of digital</span> media.
          </p>
        </div>
      </CustomContainer>
      {/* Second Section */}
      <div
        className="bg-no-repeat lg:bg-contain"
        style={{
          backgroundImage: `url(${BUILTINBGONE.src})`,
          backgroundSize: "100%, 100%",
        }}
      >
        <CustomContainer>
          <div className="grid lg:flex justify-between gap-4 py-10">
            <div className="flex-1/2">
              <div className="text-[40px] font-[700] leading-11">
                Extract Unlimited Revenue With Built-In Monetization Models
              </div>
              <p className="text-lg mt-2 lg:mt-4">
                Monetize your content through a combinations of revenue
                generations mechanisms across Web, Motile & TV
              </p>
              <Accordion type="single" defaultValue="item-1">
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    Subscription Video on Demand (SVOD)
                  </AccordionTrigger>
                  <AccordionContent>
                    Where audiences pay a recurring subscription fee to accesses
                    your content. Create Daily, Monthly, Quarterly, Yearly
                    packages and more, and choose number of devices, Ad dislays
                    and more!
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Pay-per View/Rent (TVOD)</AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger>
                    VAST Base In-Video Ads (AVOD)
                  </AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger>Display Ads (AdMob)</AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5">
                  <AccordionTrigger>Custom Display Ads</AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-6">
                  <AccordionTrigger>Tips/Donations</AccordionTrigger>
                  <AccordionContent>
                    Yes. It adheres to the WAI-ARIA design pattern.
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
    </div>
  );
};

export default DynamicWorld;
