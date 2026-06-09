type PopupCloseHandlerOptions = {
    popup: Window
    callbackUrl: string
    channelName?: string
    onSuccess: () => void
    onCancel: () => void
    onError: (message: string) => void // 📍 Tambahkan prop onError
}

export class PopupCloseHandler {
    private popup: Window
    private channel: BroadcastChannel
    private intervalId: ReturnType<typeof setInterval> | null = null
    private onSuccess: () => void
    private onCancel: () => void
    private onError: (message: string) => void // 📍 Definisikan ke dalam class
    private resolved = false

    constructor({
        popup,
        channelName = "auth_popup",
        onSuccess,
        onCancel,
        onError, // 📍 Inisialisasi
    }: PopupCloseHandlerOptions) {
        this.popup = popup
        this.onSuccess = onSuccess
        this.onCancel = onCancel
        this.onError = onError
        this.channel = new BroadcastChannel(channelName)
    }

    start() {
        this.channel.onmessage = (event) => {
            if (event.data?.type === "AUTH_SUCCESS") {
                this.resolved = true
                this.cleanup()
                this.popup.close()
                this.onSuccess()
            }

            if (event.data?.type === "AUTH_ERROR") {
                this.resolved = true // Kunci agar onCancel tidak ikutan terpicu
                this.cleanup()
                this.popup.close() // ⚡ Popup langsung ditutup seketika tanpa nunggu interval!
                this.onError(event.data.message || "Terjadi kesalahan otentikasi.")
            }
        }

        this.intervalId = setInterval(() => {
            if (this.popup.closed) {
                this.cleanup()
                if (!this.resolved) {
                    this.onCancel() // User sengaja menutup popup sendiri
                }
            }
        }, 500)

        // this.intervalId = setInterval(() => {
        //     if (this.popup.closed) {
        //         this.cleanup()
        //         if (!this.resolved) this.onCancel()
        //         return
        //     }

        //     try {
        //         const popupUrl = new URL(this.popup.location.href)
        //         if (
        //             popupUrl.origin === window.location.origin &&
        //             popupUrl.searchParams.get("error")
        //         ) {
        //             this.resolved = true
        //             this.cleanup()
        //             this.popup.close()
        //             this.onError(popupUrl.searchParams.get("error") || "Login gagal.")
        //         }
        //     } catch {
        //         // Cross-origin error, abaikan saja
        //     }
        // }, 500)
    }

    private cleanup() {
        if (this.intervalId !== null) {
            clearInterval(this.intervalId)
            this.intervalId = null
        }
        this.channel.close()
    }
}