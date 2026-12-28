import { skillsByCategory } from "./history";
import { cvJsonPath, profile, siteUrl } from "./profile";
import type { Project } from "./project";
import { getRoleSkills, type Role } from "./roles/common-roles";
import courseRoles from "./roles/course-roles";
import educationRoles from "./roles/education-roles";
import researchRoles from "./roles/research-roles";
import volunteerRoles from "./roles/volunteer-roles";
import workRoles from "./roles/work-roles";
import { sideProjects } from "./side-projects";
import { skillCategories } from "./skills";

// Dates are only meaningful to the month, which is also what the CV page shows.
const toMonth = (date?: Date) => date?.toISOString().slice(0, 7);

// Descriptions are indented template literals. Strip that so the markdown is clean.
const toMarkdown = (text?: string) =>
  text?.replace(/^[ \t]+|[ \t]+$/gm, "").trim() || undefined;

const toProject = (project: Project) => ({
  name: project.name,
  summary: project.shortDescription,
  description: toMarkdown(project.description),
  highlights: project.bulletPoints ?? [],
  keywords: (project.skills ?? []).map((skill) => skill.name),
  url: project.github,
});

// Fields shared by every kind of role. A missing endDate means ongoing.
const toEntry = (role: Role) => ({
  location: role.location,
  startDate: toMonth(role.startDate),
  endDate: toMonth(role.endDate),
  summary: toMarkdown(role.description),
  highlights: role.bulletPoints ?? [],
  keywords: getRoleSkills(role).map((skill) => skill.name),
});

/**
 * The full CV in JSON Resume format (https://jsonresume.org/schema).
 * `research`, `courses`, and `projects` nested in a job are extensions: the
 * schema has no equivalent, but allows additional properties.
 */
export function getCvJson() {
  return {
    $schema:
      "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    meta: {
      canonical: `${siteUrl}${cvJsonPath}`,
      note: "Complete CV, generated from the same data as the HTML version. Entries without an endDate are ongoing. Text fields may contain Markdown.",
    },
    basics: {
      name: `${profile.name} ${profile.honorificSuffix}`,
      label: profile.tagline,
      image: `${siteUrl}/bence_szabo.jpg`,
      url: siteUrl,
      summary: profile.summary.join("\n\n"),
      location: {
        city: profile.location.city,
        countryCode: profile.location.countryCode,
      },
      profiles: [
        { network: "LinkedIn", ...profile.linkedin },
        { network: "GitHub", ...profile.github },
      ],
    },
    work: workRoles.map((role) => ({
      name: role.institution,
      position: role.name,
      ...toEntry(role),
      projects: (role.projects ?? []).map(toProject),
    })),
    research: researchRoles.map((role) => ({
      name: role.institution,
      position: role.name,
      ...toEntry(role),
    })),
    education: educationRoles.map((role) => ({
      institution: role.institution,
      studyType: role.name,
      ...toEntry(role),
    })),
    courses: courseRoles.map((role) => ({
      name: role.name,
      institution: role.institution,
      platform: role.location,
      ...toEntry(role),
      location: undefined,
    })),
    volunteer: volunteerRoles.map((role) => ({
      organization: role.institution,
      position: role.name,
      ...toEntry(role),
    })),
    skills: skillCategories.map((category) => ({
      name: category,
      keywords: [...(skillsByCategory[category] ?? [])]
        .sort((a, b) => b.mastery - a.mastery)
        .map((skill) => skill.name),
    })),
    projects: sideProjects.map(toProject),
  };
}
