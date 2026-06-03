import { rewardService } from "@/features/rewards/services/rewardService"

export default async function DashboardRewardsPage() {
    const reward = await rewardService.getSummary()

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Reward</h2>
            <p className="mt-2 text-gray-500">Informasi poin dan status reward pengguna.</p>

            <div className="mt-4 rounded-2xl border border-gray-100 p-4">
                <p className="text-sm text-gray-500">Tier</p>
                <p className="text-xl font-bold text-gray-900">{reward.tier}</p>

                <p className="mt-3 text-sm text-gray-500">Poin Saat Ini</p>
                <p className="text-xl font-bold text-gray-900">{reward.points}</p>

                <p className="mt-3 text-sm text-gray-500">Poin Akan Kedaluwarsa</p>
                <p className="text-lg font-semibold text-gray-900">{reward.expiringPoints ?? 0}</p>
            </div>
        </div>
    )
}

