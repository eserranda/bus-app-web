import { rewardRepository } from "../repositories/rewardRepository"
import { RewardSummary } from "../types/reward"

export class RewardService {
  async getSummary(): Promise<RewardSummary> {
    return rewardRepository.getSummary()
  }
}

export const rewardService = new RewardService()

