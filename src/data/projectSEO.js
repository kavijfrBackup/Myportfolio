const siteOrigin = "https://kavija.arqeno.work";

export function productionSEO(project) {
  const description = Array.isArray(project.description) && project.description.length > 0
    ? project.description.join(" ")
    : [project.name, project.subtitle].join(" · ");

  return {
    title: `${project.name} | KAVIJFR`,
    description: description.slice(0, 160),
    canonical: `${siteOrigin}/production/${project.id}`,
    image: new URL(project.screenshots?.[0]?.src ?? project.coverImage, siteOrigin).href
  };
}

export function sandboxSEO(project) {
  return {
    title: `${project.title} | kavijfr`,
    description: [project.description].flat()[0],
    canonical: `${siteOrigin}/sandbox/${project.slug}`,
    image: new URL(project.image, siteOrigin).href
  };
}
