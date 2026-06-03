import { MOCK_REWARD_SUMMARY } from "../data/mockRewards"
import { RewardSummary } from "../types/reward"

export class RewardRepository {
  async getSummary(): Promise<RewardSummary> {
    return Promise.resolve(MOCK_REWARD_SUMMARY)
  }
}

export const rewardRepository = new RewardRepository()

