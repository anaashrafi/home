import React, { Suspense } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";
import AboutSection from "../components/modern/AboutSection";

const AboutPage = () => (
  <div>
    <PageHeader kicker="~/about" title="About Me" subtitle="Background, focus areas and the toolkit I work with day to day." />
    <Suspense fallback={<LoadingSpinner />}>
      <AboutSection />
    </Suspense>
  </div>
);

export default AboutPage;
