const projects = [
  { name: "CEIBA San Pedro Claver", href: "/san-pedro-claver" },
];

export default function ProjectNavigation() {
  return (
    <details className="kronix-games kronix-projects">
      <summary>Proyectos <span aria-hidden="true">⌄</span></summary>
      <ul>
        {projects.map((project) => (
          <li key={project.href}>
            <a href={project.href}>{project.name}</a>
          </li>
        ))}
      </ul>
    </details>
  );
}
