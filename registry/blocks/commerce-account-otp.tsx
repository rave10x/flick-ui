"use client";

import { useState } from "react";

import { DirectionalButton } from "@/registry/flick/directional-button";
import { GlassOtp } from "@/registry/flick/glass-otp";
import { HoldRadialButton } from "@/registry/flick/hold-radial-button";
import { toast } from "@/registry/flick/toast";

export default function CommerceAccountOtp() {
  const [email, setEmail] = useState("aarav@atelier.studio");
  const [otp, setOtp] = useState("");
  const [verified, setVerified] = useState(false);

  return (
    <div className="@container bg-card mx-auto w-full max-w-md space-y-5 rounded-[28px] border p-5 shadow-[0_20px_55px_-26px_#2856c14d] @md:space-y-6 @md:p-6">
      <div>
        <p className="text-muted-foreground font-mono text-xs uppercase tracking-wider">
          Express Checkout Verification
        </p>
        <h3 className="mt-1 text-xl font-semibold tracking-tight">
          Confirm identity to unlock saved cards
        </h3>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium" htmlFor="otp-email">
          Account email
        </label>
        <input
          className="bg-background h-10 w-full rounded-xl border px-3.5 text-sm outline-none focus:ring-2 focus:ring-ring"
          id="otp-email"
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          value={email}
        />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium">6-digit verification code</p>
        <div className="flex justify-center overflow-x-auto py-1">
          <GlassOtp
            expectedCode="424242"
            length={6}
            onSuccess={(code: string) => {
              setOtp(code);
              setVerified(true);
              toast.success("Verification code accepted");
            }}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-1">
        <HoldRadialButton
          className="w-full"
          confirmedLabel="Payment authorized"
          onComplete={() =>
            toast.success(
              verified
                ? `Authorized for ${email}`
                : "Hold complete — enter 6-digit OTP to link account"
            )
          }
        >
          Hold to authorize · $190
        </HoldRadialButton>
        <DirectionalButton
          className="h-10 w-full rounded-xl text-xs"
          onClick={() => toast.success(`Resent OTP (${otp || "000000"}) to ${email}`)}
        >
          Resend verification code
        </DirectionalButton>
      </div>
    </div>
  );
}
