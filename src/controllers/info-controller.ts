import { Request, Response } from "express";
import { SuccessResponse } from "@utils/common/index.js";

export const info = (req: Request, res: Response): Response => {
  return res.status(200).json(
    new SuccessResponse(
      {
        version: "1.0.0",
        name: "Node.js Starter API",
        description:
          "A sample Node.js starter project with Express and Sequelize",
      },
      "API info fetched successfully",
    ),
  );
};
