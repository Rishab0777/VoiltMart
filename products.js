// products.js - product catalog for demo
const products = [
  { id: 'p1', name: 'JBL Wireless Headphones', price: 3499, category: 'headphones', image: 'images/wireless.webp', description: 'Comfortable, long battery life, punchy bass for everyday listening.' },
  { id: 'p2', name: 'Nebula Smartwatch Pro', price: 7499, category: 'smartwatches', image: 'images/nebula smaart watch.jpg', description: 'Fitness tracking, notifications, and 5-day battery.' },
  { id: 'p3', name: 'Prism Bluetooth Speaker', price: 2299, category: 'speakers', image: 'images/prism bluetooth speaker.jpg', description: 'Portable speaker with 360° sound and bass boost.' },
  { id: 'p4', name: 'Halo Fast Charger (30W)', price: 799, category: 'accessories', image: 'images/fast charger.jpg', description: 'Compact USB-C fast charger for phones and tablets.' },
  { id: 'p5', name: 'Boat Noise-Canceling Earbuds', price: 4199, category: 'headphones', image: 'images/earbuds.webp', description: 'True wireless earbuds with great ANC and ambient mode.' },
  { id: 'p6', name: 'Iphone 17 Pro Max (64GB)', price: 19999, category: 'phones', image: 'images/iphone.webp', description: 'Sleek phone with vivid display and reliable performance.' },
  { id: 'p7', name: 'Spark USB-C Cable (2m)', price: 299, category: 'accessories', image: 'images/usb.jpg', description: 'Durable braided cable for fast charging.' },
  { id: 'p8', name: 'Echo Smart Speaker', price: 3499, category: 'speakers', image: 'images/speaker.jpg', description: 'Voice-enabled smart speaker with room-filling sound.' }
];

function getProductById(id){
  return products.find(p=>p.id===id);
}
