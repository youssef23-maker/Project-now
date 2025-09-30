// Configuration WhatsApp
// Remplacez le numéro ci-dessous par votre numéro WhatsApp au format international
// Format: code pays + numéro (sans espaces, sans +, sans tirets)
// Exemple pour le Maroc: "212612345678" (212 = code pays, 612345678 = numéro)
// Exemple pour la France: "33612345678" (33 = code pays, 612345678 = numéro)

export const WHATSAPP_NUMBER = "212623405431"; // Votre numéro WhatsApp

export const getWhatsAppLink = (message: string): string => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

