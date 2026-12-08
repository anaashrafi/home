import React, { Suspense } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import PageHeader from "../components/PageHeader";

const Interests = React.lazy(() => import("../components/home/Interests"));

const InterestsPage = () => (
  <div>
    <PageHeader kicker="~/interests" title="Outside Work" subtitle="What I spend time on when I am not building platforms." />
    <Suspense fallback={<LoadingSpinner />}>
      <Interests />
    </Suspense>
  </div>
);

export default InterestsPage;
