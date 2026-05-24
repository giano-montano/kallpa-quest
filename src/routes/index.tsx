import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useKallpa } from "@/lib/store";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const navigate = useNavigate();
  const user = useKallpa((s) => s.user);
  useEffect(() => {
    navigate({ to: user ? "/mapa" : "/onboarding", replace: true });
  }, [user, navigate]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FCE99A]">
      <p className="font-pixel text-xs">CARGANDO...</p>
    </div>
  );
}
