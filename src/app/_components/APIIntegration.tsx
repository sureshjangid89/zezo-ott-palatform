import ChooseThePlan from "@/assets/svg/ChooseThePlan.svg";
import MultiMedia from "@/assets/svg/MultiMedia.svg";
import TVConnection from "@/assets/svg/TVConnection.svg";
import TVConnectionFive from "@/assets/svg/TVConnectionFive.svg";
import TVConnectionFour from "@/assets/svg/TVConnectionFour.svg";
import TVConnectionThree from "@/assets/svg/TVConnectionThree.svg";
import TVConnectionTwo from "@/assets/svg/TVConnectionTwo.svg";
import CustomContainer from "@/components/CustomContainer";
import Image from "next/image";

const APIIntegration = () => {
  return (
    <div className="w-full">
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
                background: `radial-gradient(ellipse var(--gradient-size) at center, #00FF9950 0%, rgba(241, 109, 15, 0) 100%)`,
              }}
            />
          </div>
        </div>
      </CustomContainer>
      <div className="subheader-one mt-8 lg:mt-15">
        <div className="text-xl lg:text-2xl">MULTI - DEVICE AVAILABILITY</div>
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
        <div className="py-10 relative">
          <Image src={MultiMedia} alt="Multi Media" className="shadow-lg" />
        </div>
        <Image src={TVConnection} alt="TV ConnectionOne" className="w-full" />
        <Image
          src={TVConnectionTwo}
          alt="TV ConnectionTwo"
          className="w-full"
        />
        <Image
          src={TVConnectionThree}
          alt="TV ConnectionThree"
          className="w-full"
        />
        <div className="relative">
          <Image
            src={TVConnectionFour}
            alt="TV ConnectionFour"
            className="w-full"
          />
          <div className="inset-0 absolute left-1/2 -translate-x-1/2 w-full my-8">
            <div className="text-[30px] leading-10 lg:text-[63px] font-[700]">
              USER-FRIENDLY INTERFACE EXPERIENCE
            </div>
            <p className="mt-3 lg:mt-12 px-0 md:px-50">
              DISCOVER A USER-FRIENDLY INTERFACE WITH INTUITIVE NAVIGATION,
              PERSONALIZED RECOMMENDATIONS, AND EASY-TO-USE SEARCH
              FUNCTIONALITY, ENSURING A SEAMLESS AND ENJOYABLE VIEWING
              EXPERIENCE.
            </p>
            <p style={{ letterSpacing: "24px" }} className="pt-16 font-[600]">P L A Y E R</p>
            <p className="font-[300] pt-12" style={{ letterSpacing: "4px" }}>
              Mobile
            </p>
          </div>
        </div>
        <Image
          src={TVConnectionFive} 
          alt="TV ConnectionFive"
          className="w-full"
        />
      </div>
    </div>
  );
};

export default APIIntegration;
