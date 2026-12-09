import { useAuth } from "@/auth/useAuth";
import type { PropsWithChildren } from "react";
import { Navigate } from "react-router-dom";
import { ClockLoader } from "react-spinners";
type ProtectedRouteProps = PropsWithChildren;

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { isAuthenticated, isRestoringSession } = useAuth();
  if (isRestoringSession) {
    return (
      <div
        className="flex min-h-svh w-full items-center justify-center"
        role="status"
        aria-label="Loading"
      >
        <ClockLoader color={"var(--vacation)"} />
      </div>
    );
  } else {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }
    return children;
  }
}
