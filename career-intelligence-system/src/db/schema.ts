import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

// --- Enums
export const skillCategoryEnum = pgEnum("skill_category", [
  "languages",
  "frontend",
  "backend",
  "databases",
  "testing",
  "tools",
  "other",
]);

export const applicationStatusEnum = pgEnum("application_status", [
  "draft",
  "ready",
  "applied",
  "follow_up",
  "interview",
  "offer",
  "rejected",
]);

// --- Core tables (single-user MVP: profile is unique)
export const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  fullName: varchar("full_name", { length: 128 }).notNull(),
  targetTitle: varchar("target_title", { length: 128 }).notNull(),
  location: varchar("location", { length: 128 }).notNull(),
  email: varchar("email", { length: 256 }).notNull(),
  phone: varchar("phone", { length: 64 }).notNull(),
  links: jsonb("links")
    .$type<{ github?: string; linkedin?: string; portfolio?: string }>()
    .notNull()
    .default({}),
  summary: text("summary").notNull().default(""),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const skills = pgTable(
  "skills",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 96 }).notNull(),
    category: skillCategoryEnum("category").notNull().default("other"),
  },
  (t) => ({
    nameUnique: uniqueIndex("skills_name_unique").on(t.name),
  }),
);

export const profileSkills = pgTable(
  "profile_skills",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    profileId: uuid("profile_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    skillId: uuid("skill_id")
      .notNull()
      .references(() => skills.id, { onDelete: "cascade" }),
    selfRating: integer("self_rating").notNull().default(3), // 1-5
    hasEvidence: boolean("has_evidence").notNull().default(false),
    evidenceNote: text("evidence_note").notNull().default(""),
  },
  (t) => ({
    profileSkillUnique: uniqueIndex("profile_skills_unique").on(
      t.profileId,
      t.skillId,
    ),
  }),
);

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  profileId: uuid("profile_id")
    .notNull()
    .references(() => profiles.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 128 }).notNull(),
  stack: varchar("stack", { length: 256 }).notNull().default(""),
  repoUrl: varchar("repo_url", { length: 512 }).notNull().default(""),
  liveUrl: varchar("live_url", { length: 512 }).notNull().default(""),
  bullets: jsonb("bullets").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const jobs = pgTable("jobs", {
  id: uuid("id").primaryKey().defaultRandom(),
  company: varchar("company", { length: 128 }).notNull(),
  title: varchar("title", { length: 128 }).notNull(),
  location: varchar("location", { length: 128 }).notNull().default(""),
  url: varchar("url", { length: 768 }).notNull().default(""),
  jdText: text("jd_text").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const analyses = pgTable("analyses", {
  id: uuid("id").primaryKey().defaultRandom(),
  jobId: uuid("job_id")
    .notNull()
    .references(() => jobs.id, { onDelete: "cascade" }),
  fitScore: integer("fit_score").notNull(),
  strengths: jsonb("strengths").$type<string[]>().notNull().default([]),
  weaknesses: jsonb("weaknesses").$type<string[]>().notNull().default([]),
  requirementsJson: jsonb("requirements_json").notNull(),
  gapsJson: jsonb("gaps_json").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const documentVersions = pgTable("document_versions", {
  id: uuid("id").primaryKey().defaultRandom(),
  jobId: uuid("job_id")
    .notNull()
    .references(() => jobs.id, { onDelete: "cascade" }),
  templateVersion: varchar("template_version", { length: 32 })
    .notNull()
    .default("v1"),
  cvJson: jsonb("cv_json").notNull(),
  coverJson: jsonb("cover_json").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const applications = pgTable("applications", {
  id: uuid("id").primaryKey().defaultRandom(),
  jobId: uuid("job_id")
    .notNull()
    .references(() => jobs.id, { onDelete: "cascade" }),
  status: applicationStatusEnum("status").notNull().default("draft"),
  appliedAt: timestamp("applied_at", { withTimezone: true }),
  outcome: varchar("outcome", { length: 64 }).notNull().default(""),
  notes: text("notes").notNull().default(""),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

