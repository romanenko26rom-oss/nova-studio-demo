import {
  seed,
  type Post,
  type Project,
  type Service,
  type Settings,
} from "./content";

export const projects = (): Project[] => seed.projects;
export const services = (): Service[] => seed.services;
export const posts = (): Post[] => seed.blog_posts;
export const settings = (): Settings => seed.settings;

export function gallery(project: Project) {
  return [
    {
      image_url: project.cover_image,
      alt_text: project.title + " concept artwork",
      caption: "Concept artwork",
    },
  ];
}
