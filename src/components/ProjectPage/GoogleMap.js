import LazyMap from "./LazyMap";
import Section from "../ui/Section/Section";
import SectionTitle from "../ui/SectionTitle/SectionTitle";

export default function GoogleMap({ project }) {
  return (
    <Section>
      <SectionTitle text={"Location"} />
      <p className="text-xl text-center">{project.location}</p>
      <div className="border-1 border-gold-dark rounded-lg overflow-hidden">
        <LazyMap
          src={project.locationEmbed}
          title={`Map of ${project.name}`}
        />
      </div>
    </Section>
  );
}
