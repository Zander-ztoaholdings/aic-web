import HomeNav from "@/app/components/home/HomeNav";
import HomeSections from "@/app/components/home/HomeSections";
import StackHome from "@/app/components/stack/StackHome";

export default function HomePage() {
  return (
    <>
      <HomeNav />
      <main id="main-content">
        <StackHome />
        <HomeSections />
      </main>
    </>
  );
}
