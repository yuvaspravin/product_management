export const decodeJwt = (token) => {
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = atob(normalized);
    return JSON.parse(json);
  } catch {
    return null;
  }
};

export const getTokenExpiryMs = (token) => {
  const payload = decodeJwt(token);
  if (!payload?.exp) return null;
  return payload.exp * 1000;
};

export const isTokenExpired = (token) => {
  const expiry = getTokenExpiryMs(token);
  if (!expiry) return false;
  return Date.now() >= expiry;
};

export const getUserFromToken = (token) => {
  const payload = decodeJwt(token);
  if (!payload) return null;

  const role =
    payload.role ??
    payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ??
    payload.Role;

  const username =
    payload.unique_name ??
    payload.sub ??
    payload.username ??
    payload.name;

  return {
    username: username ?? "User",
    role: role ?? "User",
    userId: payload.UserId ?? payload.userId ?? null,
  };
};
