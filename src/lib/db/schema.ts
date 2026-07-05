import {
  boolean,
  integer,
  json,
  pgTable,
  serial,
  text,
  varchar,
} from "drizzle-orm/pg-core";

export const settings = pgTable("settings", {
  id: serial("id").primaryKey(),
  heroName: varchar("hero_name", { length: 255 }).notNull().default("Abdinasir"),
  heroTitle: text("hero_title").default("Full-Stack Developer | Building smooth, modern web experiences"),
  aboutTerminalLine1: text("about_terminal_line1").default("Abdinasir Isse — Full-Stack Developer"),
  aboutTerminalLine2: text("about_terminal_line2").default(
    "Passionate about building elegant, user-friendly web solutions."
  ),
  aboutParagraph1: text("about_paragraph1"),
  aboutParagraph2: text("about_paragraph2"),
  aboutParagraph3: text("about_paragraph3"),
  aboutImage: text("about_image").default("/images/ai.png"),
  educationTitle: varchar("education_title", { length: 100 }).default("Education"),
  educationContent: text("education_content"),
  experienceSummaryTitle: varchar("experience_summary_title", { length: 100 }).default("Experience"),
  experienceSummaryContent: text("experience_summary_content"),
  interestsTitle: varchar("interests_title", { length: 100 }).default("Interests"),
  interestsContent: text("interests_content"),
  githubUrl: text("github_url").default("https://github.com"),
  linkedinUrl: text("linkedin_url").default("https://linkedin.com"),
  twitterUrl: text("twitter_url").default("https://twitter.com"),
  footerQuote: text("footer_quote").default("Let's build something amazing together."),
  footerCopyright: text("footer_copyright").default("© 2026 Abdinasir Isse. All rights reserved."),
  siteTitle: varchar("site_title", { length: 255 }).default("Abdinasir Isse"),
  siteDescription: text("site_description").default(
    "Full-Stack Developer Portfolio showcasing React, Node.js, and modern web development skills"
  ),
  contactSectionQuote: text("contact_section_quote").default("Let's build something amazing together."),
  projectsSectionQuote: text("projects_section_quote").default(
    "Turning ideas into reality, one project at a time."
  ),
  experienceSectionQuote: text("experience_section_quote").default(
    "Every challenge is an opportunity to grow."
  ),
});

export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  image: text("image"),
  technologies: json("technologies").$type<string[]>().notNull().default([]),
  github: text("github"),
  live: text("live"),
  sortOrder: integer("sort_order").notNull().default(0),
  featured: boolean("featured").notNull().default(true),
});

export const skills = pgTable("skills", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  iconKey: varchar("icon_key", { length: 50 }).notNull(),
  level: varchar("level", { length: 50 }),
  description: text("description"),
  color: varchar("color", { length: 50 }).default("bg-accent-blue"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const experience = pgTable("experience", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  company: varchar("company", { length: 255 }),
  period: varchar("period", { length: 100 }),
  description: json("description").$type<string[]>().notNull().default([]),
  sortOrder: integer("sort_order").notNull().default(0),
});

export type Settings = typeof settings.$inferSelect;
export type Project = typeof projects.$inferSelect;
export type Skill = typeof skills.$inferSelect;
export type Experience = typeof experience.$inferSelect;
