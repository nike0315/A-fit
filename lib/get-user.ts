import { cookies } from "next/headers"
import { verifyToken } from "./auth"

export async function getUser() {
  const cookieStore = await cookies()
  const token = cookieStore.get("auth-token")

  if (!token) {
    return null
  }

  const decoded = verifyToken(token.value)

  if (!decoded) {
    return null
  }

  return decoded
}
