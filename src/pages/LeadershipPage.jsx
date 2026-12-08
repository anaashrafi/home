import React, { Suspense } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

const Leadership = React.lazy(() => import("../components/home/Leadership"));

const LeadershipPage = () => (
  <div>
    <PageHeader kicker="~/leadership" title="Leadership" subtitle="How I lead, what I've done as a lead, and how that carries into engineering management. Each example names the role it comes from." />
    <Suspense fallback={<LoadingSpinner />}>
      <Leadership />
    </Suspense>
  </div>
);

export default LeadershipPage;
