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
        }
    },
    plugins: [
        admin() 
    ]
});
