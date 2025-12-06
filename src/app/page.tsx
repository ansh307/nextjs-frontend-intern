import FeaturedWorks from "@/components/FeaturedWorks/FeaturedWorks";
import RecentPost from "@/components/RecentPost/RecentPost";
import Hero from "@/components/hero/Hero";

export default function Home() {
  return (
   <div>
      <Hero />
      <RecentPost />
      <FeaturedWorks />
   </div>
  );
}
