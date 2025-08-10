import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '@/lib/mongodb'; // Importa la conexión desde lib

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Método no permitido' });
  }

  try {
    const client = await clientPromise;
    const db = client.db('test'); // Cambia 'test' por el nombre de tu base de datos
    const collection = db.collection('items'); // Cambia 'items' por tu colección

    const data = req.body;

    if (!data || Object.keys(data).length === 0) {
      return res.status(400).json({ message: 'No se han enviado datos' });
    }

    const result = await collection.insertOne(data);

    res.status(201).json({ message: 'Documento guardado', id: result.insertedId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al guardar en MongoDB' });
  }
}
