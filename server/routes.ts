import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  app.post(api.apps.generate.path, async (req, res) => {
    try {
      const { prompt } = api.apps.generate.input.parse(req.body);

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { 
            role: "system", 
            content: "You are an expert full stack developer. Generate a conceptual description, architecture, and key code snippets for a web app based on the user's prompt. Format the response in Markdown with clear headings and code blocks." 
          },
          { role: "user", content: prompt }
        ],
      });

      const content = response.choices[0].message.content || "No response generated";
      const generatedApp = await storage.createApp({ prompt, response: content });

      res.status(201).json(generatedApp);
    } catch (err) {
      console.error("Generation error:", err);
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid input" });
      }
      res.status(500).json({ message: "Failed to generate app" });
    }
  });

  app.get(api.apps.list.path, async (req, res) => {
    const list = await storage.getApps();
    res.json(list);
  });

  app.get(api.apps.get.path, async (req, res) => {
    const item = await storage.getApp(Number(req.params.id));
    if (!item) return res.status(404).json({ message: "App not found" });
    res.json(item);
  });

  return httpServer;
}
