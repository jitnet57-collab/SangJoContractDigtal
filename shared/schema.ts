import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const tourApplications = pgTable("tour_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  birthdate: text("birthdate").notNull(),
  address: text("address").notNull(),
  emergencyName: text("emergency_name").notNull(),
  emergencyPhone: text("emergency_phone").notNull(),
  relationship: text("relationship").notNull(),
  tourPackage: text("tour_package").notNull(),
  departureDate: text("departure_date").notNull(),
  participants: text("participants").notNull(),
  roomType: text("room_type").notNull(),
  specialRequests: text("special_requests"),
  paymentMethod: text("payment_method").notNull(),
  budget: text("budget"),
  privacyAgreement: text("privacy_agreement").notNull(),
  tourTerms: text("tour_terms").notNull(),
  marketingAgreement: text("marketing_agreement"),
  submissionTime: timestamp("submission_time").notNull().default(sql`now()`),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertTourApplicationSchema = createInsertSchema(tourApplications).omit({
  id: true,
  submissionTime: true,
}).extend({
  name: z.string().min(1, "성명을 입력해 주세요"),
  phone: z.string().regex(/^010-\d{4}-\d{4}$/, "올바른 연락처를 입력해 주세요 (010-0000-0000)"),
  email: z.string().email("올바른 이메일 주소를 입력해 주세요"),
  birthdate: z.string().min(1, "생년월일을 선택해 주세요"),
  address: z.string().min(1, "주소를 입력해 주세요"),
  emergencyName: z.string().min(1, "비상연락처 성명을 입력해 주세요"),
  emergencyPhone: z.string().regex(/^010-\d{4}-\d{4}$/, "올바른 비상연락처를 입력해 주세요 (010-0000-0000)"),
  relationship: z.string().min(1, "관계를 선택해 주세요"),
  tourPackage: z.string().min(1, "투어 상품을 선택해 주세요"),
  departureDate: z.string().min(1, "출발 희망일을 선택해 주세요"),
  participants: z.string().min(1, "참가 인원을 선택해 주세요"),
  roomType: z.string().min(1, "객실 타입을 선택해 주세요"),
  paymentMethod: z.string().min(1, "결제 방법을 선택해 주세요"),
  privacyAgreement: z.string().min(1, "개인정보 수집 및 이용에 동의해 주세요"),
  tourTerms: z.string().min(1, "투어 이용약관에 동의해 주세요"),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertTourApplication = z.infer<typeof insertTourApplicationSchema>;
export type TourApplication = typeof tourApplications.$inferSelect;
