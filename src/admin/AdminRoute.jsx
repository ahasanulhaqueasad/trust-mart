import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import { supabase } from "../lib/supabase";

const AdminRoute = () => {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    let verificationId = 0;
    let authTimer;

    const checkAdmin = async (session) => {
      const currentVerification = ++verificationId;

      if (!session) {
        if (active) {
          setStatus("unauthorized");
        }
        return;
      }

      if (active) {
        setStatus("loading");
      }

      try {
        const { data: admin, error } = await supabase
          .from("admin_users")
          .select("user_id")
          .eq("user_id", session.user.id)
          .eq("role", "admin")
          .maybeSingle();

        if (!active || currentVerification !== verificationId) return;

        if (error || !admin) {
          if (error) {
            console.error("Admin verification failed:", error.message);
          }

          await supabase.auth.signOut();

          if (active && currentVerification === verificationId) {
            setStatus("unauthorized");
          }

          return;
        }

        setStatus("authorized");
      } catch (error) {
        console.error("Admin route error:", error);

        if (active && currentVerification === verificationId) {
          setStatus("unauthorized");
        }
      }
    };

    const initializeAuth = async () => {
      try {
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) throw error;

        if (active) {
          await checkAdmin(session);
        }
      } catch (error) {
        console.error("Session verification failed:", error);

        if (active) {
          setStatus("unauthorized");
        }
      }
    };

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;

      if (authTimer) {
        clearTimeout(authTimer);
      }

      if (event === "SIGNED_OUT" || !session) {
        verificationId += 1;
        setStatus("unauthorized");
        return;
      }

      setStatus("loading");

      // Supabase auth callback-এর বাইরে verification চালানো হচ্ছে।
      authTimer = setTimeout(() => {
        if (active) {
          checkAdmin(session);
        }
      }, 0);
    });

    return () => {
      active = false;
      verificationId += 1;

      if (authTimer) {
        clearTimeout(authTimer);
      }

      subscription.unsubscribe();
    };
  }, []);

  if (status === "loading") {
    return (
      <div
        className="flex min-h-screen items-center justify-center bg-gray-100"
        role="status"
        aria-label="Admin access যাচাই করা হচ্ছে"
      >
        <LoaderCircle
          size={36}
          className="animate-spin text-green-700"
          aria-hidden="true"
        />
      </div>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
