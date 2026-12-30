import { authClient } from "@/lib/auth-client";

export default async function verifyToken () {

const { data: tokenData, error: tokenError } = await authClient.token();
if (tokenError) {
  // handle error
}
if (tokenData) {
  const jwtToken = tokenData?.token;
  return jwtToken;
}
}