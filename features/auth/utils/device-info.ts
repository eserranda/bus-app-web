export function getDeviceInfo(): string {
  if (typeof window === "undefined") {
    return "server"
  }

  const ua = navigator.userAgent
  let deviceType = "desktop"
  let browser = "unknown"
  let os = "unknown"

  // Deteksi device type
  if (/mobile/i.test(ua)) {
    deviceType = "mobile"
  } else if (/tablet|ipad/i.test(ua)) {
    deviceType = "tablet"
  }

  // Deteksi browser
  if (/edg/i.test(ua)) {
    browser = "edge"
  } else if (/chrome/i.test(ua) && !/edg/i.test(ua)) {
    browser = "chrome"
  } else if (/safari/i.test(ua) && !/chrome/i.test(ua)) {
    browser = "safari"
  } else if (/firefox/i.test(ua)) {
    browser = "firefox"
  }

  // Deteksi OS
  if (/windows/i.test(ua)) {
    os = "windows"
  } else if (/mac/i.test(ua)) {
    os = "macos"
  } else if (/linux/i.test(ua)) {
    os = "linux"
  } else if (/android/i.test(ua)) {
    os = "android"
  } else if (/iphone|ipad|ipod/i.test(ua)) {
    os = "ios"
  }

  return `${deviceType}|${os}|${browser}`
}
