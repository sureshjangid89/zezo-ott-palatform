import HeaderLogo from "@/assets/svg/HeaderLogo.svg";
import Logo from "@/assets/svg/Logo.svg";
import Image from "next/image";

const Header = () => {
  return (
    <div className="bg-black w-full">
      <div className="py-4 mx-3 lg:mx-8">
        <div className="flex gap-2">
          <Image
            width={20}
            height={20}
            src={Logo}
            alt="Logo"
            className="w-8 lg:w-12"
          />
          <Image
            width={50}
            height={50}
            src={HeaderLogo}
            alt="Header Logo"
            className="w-14 lg:w-18"
          />
        </div>
      </div>
    </div>
  );
};

export default Header;
