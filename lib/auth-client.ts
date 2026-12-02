
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";
import { adminClient } from "better-auth/client/plugins"

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,

  plugins: [
    inferAdditionalFields({
      user: {
        accountType: {
          type: "string",
        },
        isBlocked: {
          type: "boolean",
        },
      },
    }),
    
    adminClient(),
    
  ],
});

export const { signIn, signUp, useSession } = authClient;
