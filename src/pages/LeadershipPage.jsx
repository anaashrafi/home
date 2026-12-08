import React, { Suspense } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

const Leadership = React.lazy(() => import("../components/home/Leadership"));

const LeadershipPage = () => (
  <div>
    <PageHeader kicker="~/leadership" title="Leadership" subtitle="How I build teams, mentor engineers and set technical direction, with the role each example comes from." />
    <Suspense fallback={<LoadingSpinner />}>
      <Leadership />
    </Suspense>
  </div>
);

export default LeadershipPage;
