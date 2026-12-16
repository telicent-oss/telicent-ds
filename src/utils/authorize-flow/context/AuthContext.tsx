import type { AuthClient } from "@telicent-oss/fe-auth-lib";
import { createContext } from "react";

// The parts of the client that useAuth reads. AuthProvider supplies the client.
export type AuthContextClient = Pick<
  AuthClient,
  "getState" | "subscribe" | "signOut"
>;

export const AuthContext = createContext<AuthContextClient | null>(null);
