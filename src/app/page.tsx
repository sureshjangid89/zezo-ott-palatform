import About from "./_components/About";
import APIIntegration from "./_components/APIIntegration";
import BeautifullyDesigned from "./_components/BeautifullyDesigned";
import Exclusive from "./_components/Exclusive";
import Features from "./_components/Features";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <div className="space-y-10 md:space-y-25">
      <About />
      <Exclusive />
      <Features />
      <BeautifullyDesigned />
      <div>
        <APIIntegration />
        <Footer />
      </div>
    </div>
  );
}
