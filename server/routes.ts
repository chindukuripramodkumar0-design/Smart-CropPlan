import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import session from "express-session";
import MemoryStore from "memorystore";

const SessionStore = MemoryStore(session);

declare module 'express-session' {
  interface SessionData {
    userId: number;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Basic session setup for mock authentication
  app.use(session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    store: new SessionStore({ checkPeriod: 86400000 }),
    cookie: { secure: process.env.NODE_ENV === "production" }
  }));

  // Mock requireAuth middleware
  const requireAuth = (req: any, res: any, next: any) => {
    if (!req.session?.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    next();
  };

  // Auth
  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      const user = await storage.getUserByUsername(input.username);
      if (!user || user.password !== input.password) { // Mock password check
        return res.status(401).json({ message: "Invalid credentials" });
      }
      req.session.userId = user.id;
      const { password, ...userResponse } = user;
      res.json(userResponse);
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ message: e.errors[0].message });
      }
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      const existing = await storage.getUserByUsername(input.username);
      if (existing) {
        return res.status(400).json({ message: "Username already exists" });
      }
      const user = await storage.createUser(input);
      req.session.userId = user.id;
      const { password, ...userResponse } = user;
      res.status(201).json(userResponse);
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ message: e.errors[0].message });
      }
      res.status(500).json({ message: "Internal error" });
    }
  });

  app.get(api.auth.me.path, async (req, res) => {
    if (!req.session.userId) {
      return res.json(null);
    }
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      req.session.userId = undefined;
      return res.json(null);
    }
    const { password, ...userResponse } = user;
    res.json(userResponse);
  });

  app.post(api.auth.logout.path, (req, res) => {
    req.session.destroy(() => {
      res.json({ message: "Logged out" });
    });
  });

  // Optimize (mocked PuLP logic in JS)
  app.post(api.optimization.calculate.path, async (req, res) => {
    try {
      const input = api.optimization.calculate.input.parse(req.body);
      const results = input.crops.map(crop => {
        const revenue = crop.yield * crop.presentPrice * crop.landUsed;
        const netProfit = revenue - crop.costOfCultivation;
        const roi = (netProfit / crop.costOfCultivation) * 100;
        
        // Simple NPV calculation with 10% discount rate over 5 years
        const discountRate = 0.10;
        let npv = -crop.costOfCultivation;
        for (let i = 1; i <= 5; i++) {
          npv += netProfit / Math.pow(1 + discountRate, i);
        }
        return { cropName: crop.cropName, netProfit, roi, npv };
      });

      const totalNetProfit = results.reduce((sum, r) => sum + r.netProfit, 0);
      const totalInvestment = input.crops.reduce((sum, c) => sum + c.costOfCultivation, 0);
      const totalRoi = (totalNetProfit / totalInvestment) * 100;
      const totalNpv = results.reduce((sum, r) => sum + r.npv, 0);

      res.json({
        results,
        totalNetProfit,
        totalRoi,
        totalNpv
      });
    } catch (e) {
       if (e instanceof z.ZodError) {
        return res.status(400).json({ message: e.errors[0].message });
      }
      res.status(500).json({ message: "Internal error" });
    }
  });

  // Sessions
  app.get(api.sessions.list.path, requireAuth, async (req, res) => {
    const sessions = await storage.getSessions(req.session.userId!);
    res.json(sessions);
  });

  app.post(api.sessions.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.sessions.create.input.parse(req.body);
      const session = await storage.createSession(req.session.userId!, input);
      res.status(201).json(session);
    } catch (e) {
      if (e instanceof z.ZodError) {
        return res.status(400).json({ message: e.errors[0].message });
      }
      res.status(500).json({ message: "Internal error" });
    }
  });

  // Marketplace
  app.get(api.marketplace.list.path, async (req, res) => {
    const listings = await storage.getMarketplaceListings();
    res.json(listings);
  });

  app.post(api.marketplace.create.path, requireAuth, async (req, res) => {
    try {
      const input = api.marketplace.create.input.parse(req.body);
      const listing = await storage.createMarketplaceListing(req.session.userId!, input);
      res.status(201).json(listing);
    } catch (e) {
       if (e instanceof z.ZodError) {
        return res.status(400).json({ message: e.errors[0].message });
      }
      res.status(500).json({ message: "Internal error" });
    }
  });

  // Schemes
  app.get(api.schemes.list.path, async (req, res) => {
    const schemes = await storage.getSchemes();
    res.json(schemes);
  });

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingSchemes = await storage.getSchemes();
  if (existingSchemes.length === 0) {
    await storage.createScheme({
      name: "PM-KISAN",
      description: "Pradhan Mantri Kisan Samman Nidhi is an initiative by the government of India in which all farmers will get up to ₹6,000 per year as minimum income support.",
      eligibility: "Small and marginal farmers with cultivable land holding up to 2 hectares.",
      benefits: "₹6,000 per year in three equal installments.",
      state: "All India"
    });
    await storage.createScheme({
      name: "PMFBY",
      description: "Pradhan Mantri Fasal Bima Yojana aims to provide insurance coverage and financial support to the farmers in the event of failure of any of the notified crop.",
      eligibility: "All farmers growing notified crops in a notified area.",
      benefits: "Insurance coverage against crop loss due to natural calamities, pests & diseases.",
      state: "All India"
    });
  }
}
