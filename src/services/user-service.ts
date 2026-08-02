import { userQueries } from '../db/queries';
import type { NewUser, User } from '../db/schema/users';

interface UserCreationResult {
  user: User;
  isNewUser: boolean;
}

export const userService = {
  /**
   * Gracefully ensures a user exists in the database
   */
  ensureUserExists: async (userData: NewUser): Promise<UserCreationResult> => {
    try {
      const existing = await userQueries.getByUserId(userData.userId);
      if (existing) {
        return { user: existing, isNewUser: false };
      }
      const newUser = await userQueries.create(userData);
      return { user: newUser, isNewUser: true };
    } catch (error) {
      console.error('[userService.ensureUserExists] Failed to ensure user exists:', error);
      throw error;
    }
  },

  getUserById: async (userId: string): Promise<User | null> => {
    return userQueries.getByUserId(userId);
  },

  getUserByEmail: async (email: string): Promise<User | null> => {
    return userQueries.getByEmail(email);
  },

  updateUser: async (userId: string, data: Partial<NewUser>): Promise<User | null> => {
    return userQueries.update(userId, data);
  },
};
