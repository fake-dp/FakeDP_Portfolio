import { AuthForm } from "../_components/auth-form";
export const metadata = { title: "회원가입 — ClassOn", robots: { index: false } };
export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
