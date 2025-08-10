import type { NextApiRequest, NextApiResponse } from "next";
import clientPromise from "@/lib/mongodb";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "GET") {
    try {
      const client = await clientPromise;
      const db = client.db("test"); // Cambia si usas otro nombre de base de datos
      const collection = db.collection("items"); // Cambia si usas otro nombre de colección

      const items = await collection.find({}).toArray();

      res.status(200).json(items);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error fetching items" });
    }
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}
