import type { Project } from "@/content/projects";
import { getProjectDiagram } from "@/content/project-diagrams";

const diagramKinds = {
  completed: "Verified / behavior map",
  "in-development": "In development / target flow",
  planned: "Planned / design sketch",
} satisfies Record<Project["status"], string>;

function ProjectMap({ project }: { project: Project }) {
  const diagram = getProjectDiagram(project.slug);
  return (
    <svg aria-hidden="true" focusable="false" className="project-map" viewBox="0 0 442 153">
      <path className="project-map-guide" d="M22 18 H420 M22 141 H420" />
      {diagram.paths.map((path) => <path className="project-map-wire" key={path} d={path} />)}
      {diagram.points.map(([x, y, label], index) => {
        const terminal = index === diagram.points.length - 1;
        return (
          <g key={`${x}-${y}`}>
            <circle className={terminal ? "project-map-end" : "project-map-node"} cx={x} cy={y} r={terminal ? 7 : 4.7} />
            {label && <text x={x} y={y + (y < 108 ? 22 : 20)}>{label}</text>}
          </g>
        );
      })}
    </svg>
  );
}

export function ProjectCardDiagram({ project }: { project: Project }) {
  const diagram = getProjectDiagram(project.slug);
  return (
    <span className="project-card-diagram" data-diagram-status={project.status} data-testid="project-card-diagram">
      <ProjectMap project={project} />
      <span className="project-card-diagram-caption">{diagram.summary}</span>
    </span>
  );
}

export function ProjectCaseDiagram({ project }: { project: Project }) {
  const diagram = getProjectDiagram(project.slug);
  return (
    <figure className="project-case-diagram" data-diagram-status={project.status} data-testid="project-case-diagram">
      <figcaption className="project-case-diagram-caption">
        <p className="project-diagram-kicker">{diagramKinds[project.status]}</p>
        <h2>{diagram.title}</h2>
        <p>{diagram.summary}</p>
      </figcaption>
      <ProjectMap project={project} />
      <p className="project-case-diagram-description">{diagram.description}</p>
    </figure>
  );
}
