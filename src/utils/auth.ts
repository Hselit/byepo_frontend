type UserLike = Record<string, unknown> | null | undefined;

export function getRoleNameFromUser(user: UserLike): string | null {
  if (!user) return null;
  const u = user as Record<string, unknown>;
  const role = u.role as Record<string, unknown> | undefined;
  return (
    (u.roleName as string | undefined) ||
    (u.rolename as string | undefined) ||
    (u.role_name as string | undefined) ||
    (role?.roleName as string | undefined) ||
    (role?.role_name as string | undefined) ||
    (role?.name as string | undefined) ||
    (role?.code as string | undefined) ||
    null
  );
}

export function getStoredRoleName(): string | null {
  return localStorage.getItem("roleName");
}

export function setStoredRoleName(roleName: string | null | undefined) {
  if (!roleName) return;
  localStorage.setItem("roleName", roleName);
}

export function getStoredUser(): Record<string, unknown> | null {
  const raw = localStorage.getItem("user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function hasStoredSession(): boolean {
  return Boolean(localStorage.getItem("token") && localStorage.getItem("user"));
}

export function clearStoredSession(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("roleName");
}
