import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

import userService from '@services/user-service.js';

import { SuccessResponse } from '@utils/common/index.js';
import { asyncHandler } from '@utils/helpers/async-handler.js';

interface CreateUserRequest extends Request {
  body: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  };
}

interface UpdateUserRequest extends Request {
  params: {
    id: string;
  };
  body: {
    firstName?: string;
    lastName?: string;
    email?: string;
    isActive?: boolean;
  };
}

interface ChangePasswordRequest extends Request {
  params: {
    id: string;
  };
  body: {
    currentPassword: string;
    newPassword: string;
  };
}

interface GetUsersRequest extends Request {
  query: {
    page?: string;
    limit?: string;
    search?: string;
    isActive?: string;
  };
}

export const createUser = asyncHandler<CreateUserRequest>(
  async (req: CreateUserRequest, res: Response) => {
    const user = await userService.createUser(req.body);

    const response = new SuccessResponse({ user }, 'User created successfully');
    return res.status(StatusCodes.CREATED).json(response);
  }
);

export const getUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await userService.getUserById(Number(id));

  const response = new SuccessResponse({ user }, 'User retrieved successfully');
  return res.status(StatusCodes.OK).json(response);
});

export const getUsers = asyncHandler<GetUsersRequest>(
  async (req: GetUsersRequest, res: Response) => {
    const { page, limit, search, isActive } = req.query;

    const options = {
      page: page ? parseInt(page, 10) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      search,
      isActive: isActive ? isActive === 'true' : undefined,
    };

    const result = await userService.getUsers(options);

    const response = new SuccessResponse(
      result,
      'Users retrieved successfully'
    );
    return res.status(StatusCodes.OK).json(response);
  }
);

export const updateUser = asyncHandler<UpdateUserRequest>(
  async (req: UpdateUserRequest, res: Response) => {
    const { id } = req.params;
    const user = await userService.updateUser(Number(id), req.body);

    const response = new SuccessResponse({ user }, 'User updated successfully');
    return res.status(StatusCodes.OK).json(response);
  }
);

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params;
  await userService.deleteUser(Number(id));

  const response = new SuccessResponse(null, 'User deleted successfully');
  return res.status(StatusCodes.OK).json(response);
});

export const changePassword = asyncHandler<ChangePasswordRequest>(
  async (req: ChangePasswordRequest, res: Response) => {
    const { id } = req.params;
    const { currentPassword, newPassword } = req.body;

    await userService.changePassword(Number(id), currentPassword, newPassword);

    const response = new SuccessResponse(null, 'Password changed successfully');
    return res.status(StatusCodes.OK).json(response);
  }
);
