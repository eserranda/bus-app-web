import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginLoading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f6f9] px-4 py-12">
      <Card className="w-full max-w-md animate-pulse rounded-[28px] border-0 bg-white p-2 shadow-sm">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto size-14 rounded-2xl bg-gray-200" />
          <CardTitle className="mx-auto h-7 w-56 rounded bg-gray-200 text-transparent">Loading</CardTitle>
          <CardDescription className="mx-auto h-5 w-72 rounded bg-gray-100 text-transparent">Loading</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-12 rounded-2xl bg-gray-200" />
        </CardContent>
      </Card>
    </main>
  )
}

