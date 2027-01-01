import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import dns from "dns";

dns.setServers(['8.8.8.8', '8.8.4.4']);

const client = new MongoClient(
  `mongodb://${process.env.MONGODB_USER}:${process.env.MONGODB_PASS}@ac-vs9p2u4-shard-00-00.eslwacu.mongodb.net:27017,ac-vs9p2u4-shard-00-01.eslwacu.mongodb.net:27017,ac-vs9p2u4-shard-00-02.eslwacu.mongodb.net:27017/?ssl=true&replicaSet=atlas-12nm8i-shard-0&authSource=admin`,
);
const db = client.db("booknook");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: 'jwt',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    },
  },
});