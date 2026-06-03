import { MOCK_USER_PROFILE } from "../data/mockUser"
import { UserProfile } from "../types/user"

export class UserRepository {
  async getProfile(): Promise<UserProfile> {
    return Promise.resolve(MOCK_USER_PROFILE)
  }
}

export const userRepository = new UserRepository()

