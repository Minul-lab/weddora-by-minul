import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins"
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(process.env.MONGODB_URI as string);
const db = client.db('weddora');

export const auth = betterAuth({
    
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: { 
    enabled: true, 
  },
  baseURL: process.env.BETTER_AUTH_URL,
  socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        },
      },
  user: {
       additionalFields: {
          accountType: {
              type: "string",
              input: true
            },
          subscriptionPlan: {
              type: "string",
              input: false,
            },
          isBlocked: {
              type: "boolean",
              defaultValue: false,
              input: false,
            },
        }
    },
    plugins: [
        admin() 
    ]
});
