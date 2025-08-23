import { type User, type InsertUser, type TourApplication, type InsertTourApplication } from "@shared/schema";
import { randomUUID } from "crypto";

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

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tourApplications: Map<string, TourApplication>;

  constructor() {
    this.users = new Map();
    this.tourApplications = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createTourApplication(insertApplication: InsertTourApplication): Promise<TourApplication> {
    const id = randomUUID();
    const application: TourApplication = {
      ...insertApplication,
      id,
      submissionTime: new Date(),
    };
    this.tourApplications.set(id, application);
    return application;
  }

  async getTourApplication(id: string): Promise<TourApplication | undefined> {
    return this.tourApplications.get(id);
  }

  async getAllTourApplications(): Promise<TourApplication[]> {
    return Array.from(this.tourApplications.values());
  }
}

export const storage = new MemStorage();
