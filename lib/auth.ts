export const MOCK_USER = { email: "admin@alma.ai", password: "password" };

export function verify(email: string, password: string) {
  return email === MOCK_USER.email && password === MOCK_USER.password;
}
