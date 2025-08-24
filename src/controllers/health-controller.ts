import { Request, Response } from "express";
import { SuccessResponse } from "@utils/common/index.js";
import { asyncHandler } from "@utils/index.js";

interface HealthStatus {
  status: "healthy" | "unhealthy";
  timestamp: string;
  uptime: number;
  environment: string;
  database?: "connected" | "disconnected" | "error";
}

export const healthCheck = asyncHandler(
  async (req: Request, res: Response): Promise<Response> => {
    const healthStatus: HealthStatus = {
      status: "healthy",
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || "development",
    };

    // If you have a database connection, you can check it here
    // Example:
    // try {
    //   await db.checkConnection();
    //   healthStatus.database = 'connected';
    // } catch (error) {
    //   healthStatus.database = 'error';
    //   healthStatus.status = 'unhealthy';
    // }

    const statusCode = healthStatus.status === "healthy" ? 200 : 503;

    return res
      .status(statusCode)
      .json(new SuccessResponse(healthStatus, "Health check completed"));
  },
);

export const readiness = asyncHandler(
  async (req: Request, res: Response): Promise<Response> => {
    // Check if the application is ready to receive traffic
    // You can add checks for database, cache, external services, etc.

    const isReady = true; // Replace with actual checks

    if (isReady) {
      return res
        .status(200)
        .json(new SuccessResponse({ ready: true }, "Application is ready"));
    } else {
      return res
        .status(503)
        .json(
          new SuccessResponse({ ready: false }, "Application is not ready"),
        );
    }
  },
);

export const liveness = asyncHandler(
  async (req: Request, res: Response): Promise<Response> => {
    // Simple liveness check - if the app can respond, it's alive
    return res
      .status(200)
      .json(new SuccessResponse({ alive: true }, "Application is alive"));
  },
);
