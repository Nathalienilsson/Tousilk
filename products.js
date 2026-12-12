// REDIGERA HÄR: Byt namn, beskrivning, pris, material, bilder och Stripe-länkar.
// Priser anges i SEK. Ange en verklig Stripe Payment Link per produkt innan försäljning.
// Med Payment Links sker köp per produkt (en produkt/antal åt gången), inte en gemensam varukorg.
window.TOUSILK_CONFIG = {
  instagram: 'https://www.instagram.com/', // BYT till er faktiska Instagram-URL
  email: 'hello@tousilk.se',
  products: [
    {id:'scarf-01',name:'The Sienna',subtitle:'Warm tones, timeless mood',price:799,material:'Material: verifieras före lansering',size:'Storlek: lägg till',image:'assets/the-sienna-knotted.png',secondaryImage:'assets/the-sienna-flat.png',badge:'THE FIRST EDIT',stock:5,paymentLink:''},
    {id:'scarf-02',name:'The Celeste',subtitle:'A little softness for every day',price:799,material:'Material: verifieras före lansering',size:'Storlek: lägg till',image:'assets/the-celeste-knotted.png',secondaryImage:'assets/the-celeste-flat.png',badge:'NEW',stock:5,paymentLink:''},
    {id:'scarf-03',name:'Soft Tulip',subtitle:'A playful touch of elegance',price:799,material:'Material: verifieras före lansering',size:'Storlek: lägg till',image:'assets/soft-tulip-knotted.webp',secondaryImage:'assets/soft-tulip-flat.webp',badge:'NEW',stock:5,paymentLink:''}
  ]
};
