import type { CalendarConfig } from '../types/calendar';

/**
 * Configuración principal del calendario de Adviento.
 * Edita estos valores en segundos antes de publicar o compartir el enlace.
 */
export const calendarConfig: CalendarConfig = {
  recipientName: 'Rocío',

  // Cambia "[Tu nombre]" por tu nombre o apodo (aparecerá en la firma y al pie)
  senderName: 'José Fernando',

  // Añade tu número de WhatsApp en formato internacional SIN "+" ni espacios.
  // Ejemplo para España: "34600000000"
  // Si lo dejas vacío (""), los botones de canjear vale abrirán WhatsApp con el mensaje listo para elegir tu chat.
  whatsappNumber: '',

  year: 2026,

  introSubtitle:
    'Veinticinco sobres pequeños para abrir sin prisas mientras llega Navidad: notas, canciones de Morat y algún vale para cobrarte cuando te apetezca.',
};
