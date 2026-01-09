import { ProjectManagement } from "@/widgets/ProjectManagement/";
import { ProjectQuestions } from "@/widgets/ProjectQuestions/";
import { RecommendProjects } from "@/widgets/RecommendProjects";
import Hero from "@/widgets/Hero";
import { ProjectNews } from "@/widgets/New";

const Home = () => {
  return (
    <>
      <Hero />
      <RecommendProjects />
      {/* Main */}
      {/* Footer */}
      <ProjectNews />
      <ProjectManagement />
      <ProjectQuestions />
    </>
  );
};

export default Home;
