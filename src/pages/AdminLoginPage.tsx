import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ShieldCheck, Loader2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Badge, Button, Card, Container, Input, SectionTitle } from "../components/ui";
import { Seo } from "../components/seo/Seo";

export function AdminLoginPage() {
  const { user, loading, signIn, mode } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (loading) {
    return (
      <Container className="grid min-h-screen place-items-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-brand-400" />
      </Container>
    );
  }

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await signIn(email, password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Seo title="Admin Login" description="Secure login for the Aditya Wadkar content dashboard." noIndex />
      <Container className="grid min-h-screen place-items-center py-20">
        <div className="w-full max-w-md">
          <Card className="space-y-6">
            <div className="space-y-3 text-center">
              <Badge>
                <ShieldCheck className="mr-2 h-3.5 w-3.5" />
                Admin Access
              </Badge>
              <SectionTitle title="Sign in to the dashboard" description={mode === "preview" ? "Preview mode is active in this development build." : undefined} />
            </div>
            <form className="space-y-4" onSubmit={onSubmit}>
              <Input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="Admin email" />
              <Input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="Password" />
              {error ? <p className="text-sm text-red-300">{error}</p> : null}
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                Sign in
              </Button>
            </form>
          </Card>
        </div>
      </Container>
    </>
  );
}
