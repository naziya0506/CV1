import { pgTable, serial, text, timestamp, varchar, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    clerkId: varchar('clerk_id', { length: 255 }).notNull().unique(),
    email: varchar('email', { length: 255 }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const coverLetters = pgTable('cover_letters', {
    id: serial('id').primaryKey(),
    userId: varchar('user_id', { length: 255 }).notNull(),
    jobTitle: varchar('job_title', { length: 255 }).notNull(),
    companyName: varchar('company_name', { length: 255 }).notNull(),
    jobDescription: text('job_description').notNull(),
    resumeText: text('resume_text').notNull(),
    generatedContent: text('generated_content').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
