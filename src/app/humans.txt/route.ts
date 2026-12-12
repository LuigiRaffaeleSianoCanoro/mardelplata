export function GET() {
  const body = `/* mardelplata.dev.ar */
/* Club tech de Mar del Plata, costa atlántica, Argentina */
/* El contacto público es el grupo de WhatsApp del sitio */

/* TEAM */
Comunidad: mardelplata.dev.ar
Sitio: https://mardelplata.dev.ar
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
