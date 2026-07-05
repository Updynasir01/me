import { config } from "dotenv";

config({ path: ".env.local" });
config();

async function seed() {
  const { db } = await import("@/lib/db");
  const { experience, projects, settings, skills } = await import("@/lib/db/schema");
  const {
    defaultExperience,
    defaultProjects,
    defaultSettings,
    defaultSkills,
  } = await import("@/lib/default-data");

  if (!db) {
    throw new Error("POSTGRES_URL is not set");
  }

  const existingSettings = await db.select().from(settings).limit(1);
  if (existingSettings.length === 0) {
    await db.insert(settings).values(defaultSettings);
  }

  const existingProjects = await db.select().from(projects).limit(1);
  if (existingProjects.length === 0) {
    await db.insert(projects).values(defaultProjects);
  }

  const existingSkills = await db.select().from(skills).limit(1);
  if (existingSkills.length === 0) {
    await db.insert(skills).values(defaultSkills);
  }

  const existingExperience = await db.select().from(experience).limit(1);
  if (existingExperience.length === 0) {
    await db.insert(experience).values(defaultExperience);
  }

  console.log("Database seeded successfully.");
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
