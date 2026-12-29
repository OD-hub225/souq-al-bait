/* SHOP SETTINGS. The owner edits this file; nothing else needs touching to go live with real numbers. */
window.SHOP = {
  preview: true,                 // true: shows the "preview" notice and does not post orders to orderEndpoint. Set to false at launch.
  orderEndpoint: '',             // address that receives each order as JSON (needed at launch)
  whatsapp: '201043283224',      // TRIAL: orders open as a ready WhatsApp message to this number (CLICK). Digits only; '' turns it off
  ramadan: { start: '2027-02-08', end: '2027-03-09' },   // expected dates, confirm with the moon sighting
  packageSaving: 0.08,           // 8% off a package that keeps at least 4 different products
  freeDeliveryFrom: 2500,        // EGP, provisional
  zones: [                       // fee in EGP, provisional. cold: frozen and chilled goods can be delivered here
    { id: 'cairo', n: ['القاهرة', 'Cairo'], fee: 70, cold: true, d: ['خلال 24 إلى 48 ساعة', 'within 24 to 48 hours'] },
    { id: 'giza', n: ['الجيزة و6 أكتوبر', 'Giza and 6th of October'], fee: 70, cold: true, d: ['خلال 24 إلى 48 ساعة', 'within 24 to 48 hours'] },
    { id: 'alex', n: ['الإسكندرية', 'Alexandria'], fee: 95, cold: false, d: ['خلال 2 إلى 4 أيام', 'within 2 to 4 days'] },
    { id: 'delta', n: ['الدلتا ومدن القناة', 'Delta and Canal cities'], fee: 110, cold: false, d: ['خلال 2 إلى 4 أيام', 'within 2 to 4 days'] },
    { id: 'upper', n: ['الصعيد وأسوان', 'Upper Egypt and Aswan'], fee: 130, cold: false, d: ['خلال 3 إلى 6 أيام', 'within 3 to 6 days'] }
  ],
  pay: {                         // put the receiving account of each service here; empty = "shown at launch"
    card: '',                    // address of the card payment page (Visa / Mastercard) from your payment provider
    instapay: '', vodafone: '', bankak: '', cashi: '', bravo: ''
  }
};
