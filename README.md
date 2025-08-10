# mi-app-fase1

## Descripción

Proyecto básico con Next.js que incluye frontend y backend integrados, con conexión a base de datos MongoDB Atlas.

Esta aplicación permite guardar y leer datos desde MongoDB usando API routes en Next.js. El frontend tiene páginas con formularios y listados que interactúan con la API.

---

## Tecnologías usadas

- Next.js 15.x (React framework con SSR y API routes)
- Tailwind CSS para estilos
- MongoDB Atlas (base de datos en la nube)
- Node.js
- Git para control de versiones

---

## Estructura principal del proyecto

- `src/app/` - Páginas y componentes React
- `src/pages/api/` - Rutas API para backend (guardan y leen datos)
- `src/lib/mongodb.ts` - Configuración y conexión con MongoDB
- `.env.local` - Variables de entorno, aquí se define la cadena de conexión a MongoDB

---

## Configuración inicial

1. Clonar el repositorio:

```bash
git clone https://github.com/xavierfb/mi-app-fase1.git
cd mi-app-fase1
