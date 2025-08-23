import { users, tourApplications, type User, type InsertUser, type TourApplication, type InsertTourApplication } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createTourApplication(application: InsertTourApplication): Promise<TourApplication>;
  getTourApplication(id: string): Promise<TourApplication | undefined>;
  getAllTourApplications(): Promise<TourApplication[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createTourApplication(insertApplication: InsertTourApplication): Promise<TourApplication> {
    const [application] = await db
      .insert(tourApplications)
      .values(insertApplication)
      .returning();
    return application;
  }

  async getTourApplication(id: string): Promise<TourApplication | undefined> {
    const [application] = await db.select().from(tourApplications).where(eq(tourApplications.id, id));
    return application || undefined;
  }

  async getAllTourApplications(): Promise<TourApplication[]> {
    return await db.select().from(tourApplications);
  }
}

export const storage = new DatabaseStorage();
