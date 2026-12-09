import React from "react";
import PageHeader from "../components/PageHeader";
import LandingZoneDiagram from "../components/work/LandingZoneDiagram";

const WorkPage = () => (
  <div>
    <PageHeader
      kicker="~/work"
      title="Anatomy of a landing zone"
      subtitle="A generic AWS multi-account layout. It isn't any one employer's estate. Select a layer to see what it's for, the controls it usually carries, and where I've built it."
    />

    <section className="section-sm">
      <div className="container">
        <LandingZoneDiagram />
      </div>
    </section>
  </div>
);

export default WorkPage;
