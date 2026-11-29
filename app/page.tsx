import Banner from "@/components/Home/Banner";
import ExtraSections from "@/components/Home/ExtraSections";
import FeaturedMenuItems from "@/components/Home/FeaturedMenuItems";
import PizzaCategories from "@/components/Home/pizza-categories";
import PizzaExperience from "@/components/Home/PizzaExperience";

export default function Page() {
  return (
    <>
    <Banner/>
    <FeaturedMenuItems/>
    <PizzaCategories/>
    <ExtraSections/>
    <PizzaExperience/>
    </>
  )
}
