import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTourApplicationSchema } from "@shared/schema";
import { googleSheetsService } from "./services/google-sheets";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Tour Application Routes
  app.post("/api/tour-applications", async (req, res) => {
    try {
      const validatedData = insertTourApplicationSchema.parse(req.body);
      
      // Save to local storage
      const application = await storage.createTourApplication(validatedData);
      
      // Save to Google Sheets
      try {
        await googleSheetsService.appendToSheet({
          ...validatedData,
          submissionTime: application.submissionTime.toLocaleString('ko-KR'),
        });
      } catch (sheetsError) {
        console.error("Google Sheets save failed:", sheetsError);
        // Continue with local storage success even if Google Sheets fails
      }
      
      res.status(201).json({
        message: "청약서가 성공적으로 제출되었습니다.",
        id: application.id,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          message: "입력 데이터가 올바르지 않습니다.",
          errors: error.errors,
        });
      } else {
        console.error("Tour application creation error:", error);
        res.status(500).json({
          message: "서버 오류가 발생했습니다. 다시 시도해 주세요.",
        });
      }
    }
  });

  app.get("/api/tour-applications", async (req, res) => {
    try {
      const applications = await storage.getAllTourApplications();
      res.json(applications);
    } catch (error) {
      console.error("Failed to fetch tour applications:", error);
      res.status(500).json({
        message: "청약서 목록을 불러오는데 실패했습니다.",
      });
    }
  });

  app.get("/api/tour-applications/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const application = await storage.getTourApplication(id);
      
      if (!application) {
        return res.status(404).json({
          message: "청약서를 찾을 수 없습니다.",
        });
      }
      
      res.json(application);
    } catch (error) {
      console.error("Failed to fetch tour application:", error);
      res.status(500).json({
        message: "청약서를 불러오는데 실패했습니다.",
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ 
      status: "healthy", 
      timestamp: new Date().toISOString(),
      service: "현대투어플랜 청약서 시스템"
    });
  });

  const httpServer = createServer(app);

  return httpServer;
}
