import AboutImg from "@/assets/images/AboutProjectImg.png";
import TextIcons from "@/assets/svg/AboutImgTextIcons.svg";
import CustomContainer from "@/components/CustomContainer";
import Image from "next/image";

const About = () => {
  return (
    <CustomContainer margin={false}>
      <div className="relative">
        <div
          className="absolute inset-0 -z-10 pointer-events-none transition-all duration-300 
             [--gradient-size:60%_50%] md:[--gradient-size:50%_50%]"
          style={{
            background: `radial-gradient(ellipse var(--gradient-size) at center, #00FF9980 0%, rgba(241, 109, 15, 0) 100%)`,
          }}
        />
        <div className="subheader-one mx-3 lg:mx-8">
          <h1 className="header-one text-primary-kolar">ABOUT THE PROJECT</h1>
          <div className="mt-3 lg:mt-5 space-y-1 lg:space-y-0">
            <p className="text-left lg:text-center font-[300]">
              <span className="font-[700]">ZEZO</span> is an innovative Indian
              VOD (Video-on-Demand) platform that boasts an extensive library of{" "}
              <span className="font-[700]">India-centric</span> content.
            </p>
            <p className="text-left lg:text-center font-[300]">
              With its availability on{" "}
              <span className="font-[700]">
                iOS and Android smartphones and tablets, web browsers, Apple TV,
                Android TV, and Smart TVs.{" "}
              </span>
            </p>
            <p className="text-left lg:text-center font-[300]">
              <span className="text-[#005f37] font-[900]">ZEZO</span> provides
              an immersive and enriching viewing experience.
            </p>
          </div>
        </div>
        <div className="mt-3 lg:mt-5 space-y-5 mx-3 lg:mx-8">
          <div>
            <Image src={AboutImg} className="mx-auto" alt="About Project" />
          </div>
          <div>
            {/* <Image
              src={UnderTextImg}
              className="mx-auto w-[90%] md:w-[60%] 2xl:w-auto"
              alt="About Project Text"
            /> */}
            <div className="text-center text-[10px] md:text-sm  lg:text-xl my-5 md:my-10">
              [ &nbsp;PHONE&nbsp; ] &nbsp;•&nbsp; [ &nbsp;TABLET&nbsp; ]
              &nbsp;•&nbsp; [ &nbsp;WEB&nbsp; ] &nbsp;•&nbsp; [ &nbsp;SMART
              TV&nbsp; ] &nbsp;•&nbsp; [ &nbsp;ANDROID TV&nbsp; ]
            </div>
          </div>
          <div>
            <Image
              src={TextIcons}
              className="mx-auto"
              alt="About Project Text Icons"
            />
          </div>
          <p className="subheader-one 2xl:px-90 font-[300]">
            Reach a vast audience by offering seamless, user-friendly apps for
            every device Android and iOS devices.
          </p>
        </div>
      </div>
    </CustomContainer>
  );
};

export default About;
