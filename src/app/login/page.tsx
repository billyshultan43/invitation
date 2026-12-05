import React from "react";
import { AuthPortal } from "@/components/admin/AuthPortal";

export default function LoginPage() {
  return <AuthPortal redirectTo="/dashboard" />;
}