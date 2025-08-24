import { Request, Response } from "express";
import { ErrorResponse } from "@utils/common/index.js";
import { StatusCodes } from "http-status-codes";

export const notFoundHandler = (_req: Request, res: Response): Response => {
  return res.status(StatusCodes.NOT_FOUND).json(
    new ErrorResponse(
      {
        message: "The requested resource was not found",
        path: _req.originalUrl,
        method: _req.method,
      },
      "Resource not found",
    ),
  );
};
