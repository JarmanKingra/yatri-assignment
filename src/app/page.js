
import styles from "./page.module.css";
import HeaderPage from "@/components/LandingPageComponents/headerPage/page";
import FeaturesBar from "@/components/LandingPageComponents/FeaturesBar/featurebar";
import IntroSection from "@/components/LandingPageComponents/IntroSection/IntroSection";
import WhyYatri from "@/components/LandingPageComponents/WhyYatriComp/WhyYatri";
import CarTypesTable from "@/components/LandingPageComponents/CarTypeTable/CarTypesTable";
import WhyChoose from "@/components/LandingPageComponents/WhyChoose/WhyChoose";
import CarRentalInfo from "@/components/LandingPageComponents/CarRentalInfo/CarRentalInfo";
import WhyOneWay from "@/components/LandingPageComponents/WhyOneWay/whyOneWay";
import ExploringSection from "@/components/LandingPageComponents/ExploringSection/exploringSection";
import TravelHighlights from "@/components/LandingPageComponents/TravelHighLights/travelHighLights";
import WhyChooseYatri from "@/components/LandingPageComponents/WhyChooseYatri/whyChooseYatri";
import Testimonials from "@/components/LandingPageComponents/Testimonials/testimonials";
import AppDownloadBanner from "@/components/LandingPageComponents/AppDownloadBanner/appDownloadBanner";
import InfoBanner from "@/components/LandingPageComponents/InfoBanner/infoBanner";

export default function Home() {
  return (
    <div className={styles.page}>
      <HeaderPage/>
      <InfoBanner/>
      <FeaturesBar/>
      <IntroSection/>
      <WhyYatri/>
      <CarTypesTable/>
      <WhyChoose/>
      <CarRentalInfo/>
      <WhyOneWay/>
      <ExploringSection/>
      <TravelHighlights/>
      <WhyChooseYatri/>
      <Testimonials/>
      <AppDownloadBanner/>
    </div>
  );
}
