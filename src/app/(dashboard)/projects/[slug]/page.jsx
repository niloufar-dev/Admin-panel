import ProjectDetails from "@/features/projects/component/ProjectDetails";
import { Suspense } from "react";

async function ProjectContent({ params }) {
  const { slug } = await params;

  return <ProjectDetails slug={slug} />;
}

export default function ProjectPage({ params }) {
  return (
    <main className="p-2 md:p-6">
      <Suspense
        fallback={
          <p className="text-muted-foreground">
            Loading project...
          </p>
        }
      >
        <ProjectContent params={params} />
      </Suspense>
    </main>
  );
}