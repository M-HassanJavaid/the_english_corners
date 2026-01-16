import CoursesSection from "@/components/CoursesSection";
import Hero from "@/components/Hero";
import MessageFromDirector from "@/components/MessageFromDirector";
import Testimonials from "@/components/Testimoinals";
import WhyUs from "@/components/WhyUs";


export default function Home() {
  return (
    <>
      <Hero />
      <MessageFromDirector/>
      <WhyUs/>
      <Testimonials/>
      {/* <AnimationsProvider/> */}

    </>
  );
}
