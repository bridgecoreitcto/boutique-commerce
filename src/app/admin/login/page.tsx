"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Shield, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { Card } from "@/components/common/Card";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        toast.error(error.message || "Invalid authentication credentials");
      } else {
        toast.success("Authenticated successfully as Tenant Administrator");
        router.push("/admin");
        router.refresh();
      }
    } catch {
      toast.error("An unexpected error occurred during authentication");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#141213] p-4 text-neutral-100">
      {/* Background Subtle Gradient */}
      <div className="absolute inset-0 bg-radial from-[#380D17]/40 via-[#141213] to-black pointer-events-none" />

      <div className="relative z-10 w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 mb-2">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl text-white font-normal">
            Bridgecore Boutique
          </h1>
          <p className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
            Merchant & Admin Access
          </p>
        </div>

        <Card variant="default" className="p-8 bg-[#1B191A] border-white/10 shadow-2xl text-left space-y-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                label="Admin Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-[#242122] border-white/10 text-white"
              />
            </div>

            <div>
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-[#242122] border-white/10 text-white"
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                variant="gold"
                size="lg"
                isLoading={isLoading}
                className="w-full gap-2"
              >
                <span>Sign In to Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>

          <div className="pt-4 border-t border-white/10 text-center">
            <p className="text-[11px] text-white/40">
              Protected by Bridgecore Tenant Isolation & Supabase RLS
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
