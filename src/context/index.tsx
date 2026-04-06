import type { ReactNode } from "react";
import { AuthContextProvider } from "../hooks/auth";

export default function ContextContainer({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div>
      <AuthContextProvider>{children}</AuthContextProvider>
    </div>
  );
}
