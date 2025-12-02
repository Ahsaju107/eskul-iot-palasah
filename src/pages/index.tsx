import HeroComponent from "./components/layouts/Hero"
import AboutComponent from "./components/layouts/About"
import ProjectComponent from "./components/layouts/Project"

export default function Home() {
  return (
    <>
      <HeroComponent/>
      <AboutComponent/>
      <ProjectComponent/>
    </>
  )
}
