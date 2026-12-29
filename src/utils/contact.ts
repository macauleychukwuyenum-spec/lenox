export const whatsappUrl = (message = 'Hello LENOX Properties, I would like to make a property enquiry.') =>
  `https://wa.me/2348067320829?text=${encodeURIComponent(message)}`
