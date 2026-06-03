import { userRepository } from "../repositories/userRepository"
import { UserProfile } from "../types/user"

export class UserService {
  async getProfile(): Promise<UserProfile> {
    return userRepository.getProfile()
  }
}

export const userService = new UserService()

