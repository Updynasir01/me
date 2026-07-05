import { asc } from "drizzle-orm";
import { db } from "@/lib/db";
import { experience, projects, settings, skills } from "@/lib/db/schema";
import {
  defaultExperience,
  defaultProjects,
  defaultSettings,
  defaultSkills,
} from "@/lib/default-data";
import type { Experience, Project, Settings, Skill } from "@/lib/db/schema";

export async function getSettings(): Promise<Settings> {
  if (!db) {
    return { id: 1, ...defaultSettings };
  }

  const rows = await db.select().from(settings).limit(1);
  if (rows.length === 0) {
    return { id: 1, ...defaultSettings };
  }

  return rows[0];
}

export async function getProjects(): Promise<Project[]> {
  if (!db) {
    return defaultProjects.map((project, index) => ({ id: index + 1, ...project }));
  }

  const rows = await db.select().from(projects).orderBy(asc(projects.sortOrder));
  if (rows.length === 0) {
    return defaultProjects.map((project, index) => ({ id: index + 1, ...project }));
  }

  return rows;
}

export async function getSkills(): Promise<Skill[]> {
  if (!db) {
    return defaultSkills.map((skill, index) => ({ id: index + 1, ...skill }));
  }

  const rows = await db.select().from(skills).orderBy(asc(skills.sortOrder));
  if (rows.length === 0) {
    return defaultSkills.map((skill, index) => ({ id: index + 1, ...skill }));
  }

  return rows;
}

export async function getExperience(): Promise<Experience[]> {
  if (!db) {
    return defaultExperience.map((item, index) => ({ id: index + 1, ...item }));
  }

  const rows = await db.select().from(experience).orderBy(asc(experience.sortOrder));
  if (rows.length === 0) {
    return defaultExperience.map((item, index) => ({ id: index + 1, ...item }));
  }

  return rows;
}

export async function getPortfolioData() {
  const [siteSettings, projectList, skillList, experienceList] = await Promise.all([
    getSettings(),
    getProjects(),
    getSkills(),
    getExperience(),
  ]);

  return {
    settings: siteSettings,
    projects: projectList,
    skills: skillList,
    experience: experienceList,
  };
}
