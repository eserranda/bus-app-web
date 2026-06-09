import { auth } from "@/features/auth"
import { SignOutButton } from "@/features/auth/components/SignOutButton"
import { userService } from "@/features/user/services/userService"

export default async function DashboardAccountPage() {
    // const profile = await userService.getProfile()
    const session = await auth()
    if (!session?.user) {
        return <p>Silakan login terlebih dahulu</p>
    }

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-900">Informasi Akun</h2>
            <p className="mt-2 text-gray-500">Data profil pengguna.</p>

            <div className="mt-4 rounded-2xl border border-gray-100 p-2 space-y-2">
                {session.user.image && (
                    <img
                        src={session.user.image}
                        alt="User Avatar"
                        className="w-15 h-15 rounded-full object-cover border border-gray-200"
                    />
                )}
                <p className="text-sm text-gray-500">Nama</p>
                <p className="font-semibold text-gray-900">{session.user.name}</p>

                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-gray-900">{session.user.email}</p>
            </div>
            <div className="mt-6" />
            <SignOutButton />
        </div >
    )
}

