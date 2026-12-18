import Leader from "@/components/ui/Leader/Leader";
import Section from "@/components/ui/Section/Section";
import SectionTitle from "@/components/ui/SectionTitle/SectionTitle";
import React from "react";
import { getTeamMembers } from "@/lib/data";
import Team from "@/components/ui/Team/Team";

const LeaderAndTeam = async () => {
  const members = await getTeamMembers();
  return (
    <Section>
      <SectionTitle text={"Meet Our Visionary Leader"} />
      <Leader />
      <Team members={members} />
    </Section>
  );
};

export default LeaderAndTeam;
