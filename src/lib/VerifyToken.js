const { data: tokenData, error: tokenError } = await authClient.token();
if (tokenError) {
  // handle error
}
if (tokenData) {
  const jwtToken = tokenData?.token;
  console.log("JWT Token:", jwtToken);
  // Use this token for authenticated requests to external services
}
