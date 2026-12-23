import CompetenceSection from "../../components/competences/CompetenceSection";
import Contact from "../../components/contact/Contact";
import IntroSection from "../../components/Intro/IntroSection";
import Parcours from "../../components/parcours/Parcours";
import MesProjets from "./projets/projets";

export default function HomePage() {
  return <><IntroSection/><MesProjets/><Parcours/><CompetenceSection/><Contact/></>;
}
