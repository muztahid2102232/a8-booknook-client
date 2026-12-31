import HeroSlider from "@/components/HeroSlider";
import NewArrivals from "@/components/NewArrivals";
import TopCategories from "@/components/TopCategories";
import HowItWorks from "@/components/HowItWorks";
import Image from "next/image";

export const metadata = { title: "Home | BookNook" };

export default function Home() {
  return (
    <>
<HeroSlider />
<NewArrivals />
<TopCategories />
<HowItWorks />
    </>
  );
}
