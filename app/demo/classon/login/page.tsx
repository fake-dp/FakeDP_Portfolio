import { AuthForm } from "../_components/auth-form";
export const metadata = { title: "로그인 — ClassOn", robots: { index: false } };
export default function LoginPage() {
  return <AuthForm mode="login" />;
}
