import { userService } from "@/features/user/services/userService"

export default async function DashboardAccountPage() {
    const profile = await userService.getProfile()

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Informasi Akun</h2>
            <p className="mt-2 text-gray-500">Data profil pengguna.</p>

            <div className="mt-4 rounded-2xl border border-gray-100 p-4 space-y-2">
                <p className="text-sm text-gray-500">Nama</p>
                <p className="font-semibold text-gray-900">{profile.name}</p>

                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-gray-900">{profile.email}</p>

                <p className="text-sm text-gray-500">Nomor Telepon</p>
                <p className="font-semibold text-gray-900">{profile.phone ?? "-"}</p>
            </div>
        </div>
    )
}

