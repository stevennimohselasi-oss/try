// Product catalogue. Prices are sample amounts and can be adjusted to match your store.
const PRODUCTS = [
  { id: 1, name: "Mint Disposable Vape", category: "Disposable Vapes", price: 18, hue: 170, featured: true, image: "img/images (7).jpg", description: "Adult-only disposable vape with a mint flavor. Nicotine warning: highly addictive." },
  { id: 2, name: "Berry Disposable Vape", category: "Disposable Vapes", price: 18, hue: 330, featured: false, image: "img/images (8).jpg", description: "Adult-only disposable vape with a berry flavor. Nicotine warning: highly addictive." },
  { id: 3, name: "Tropical Disposable Vape", category: "Disposable Vapes", price: 20, hue: 35, featured: false, image: "img/images (9).jpg", description: "Adult-only disposable vape with a tropical fruit flavor. Nicotine warning: highly addictive." },
  { id: 4, name: "Compact Pod Device", category: "Pod Systems", price: 45, hue: 195, featured: true, image: "img/images (10).jpg", description: "A reusable adult-only pod device with compact controls and rechargeable battery." },
  { id: 5, name: "Premium Pod Device", category: "Pod Systems", price: 55, hue: 220, featured: false, image: "img/images (11).jpg", description: "A rechargeable adult-only pod system with adjustable airflow." },
  { id: 6, name: "Ceramic Pod Cartridge", category: "Pods & Cartridges", price: 12, hue: 260, featured: true, image: "img/images (12).jpg", description: "Replacement pod cartridge for compatible devices. Adult use only." },
  { id: 7, name: "Mint Vape Liquid — 30ml", category: "Vape Liquids", price: 15, hue: 150, featured: false, image: "img/images (7).jpg", description: "Adult-only vape liquid in mint flavor. Contains nicotine unless otherwise labeled." },
  { id: 8, name: "Berry Vape Liquid — 30ml", category: "Vape Liquids", price: 15, hue: 315, featured: true, image: "img/images (8).jpg", description: "Adult-only vape liquid in berry flavor. Contains nicotine unless otherwise labeled." },
  { id: 9, name: "Unflavored Nicotine-Free Liquid — 30ml", category: "Vape Liquids", price: 14, hue: 70, featured: false, image: "img/images (9).jpg", description: "Adult-only nicotine-free vape liquid in an unflavored formula." },
  { id: 10, name: "USB-C Vape Charger", category: "Accessories", price: 8, hue: 210, featured: false, image: "img/images (10).jpg", description: "Replacement USB-C charging cable for compatible vaping devices." },
  { id: 11, name: "Protective Vape Case", category: "Accessories", price: 10, hue: 25, featured: false, image: "img/images (11).jpg", description: "Compact protective case for compatible vaping devices." },
  { id: 12, name: "Coils & O-Ring Pack", category: "Accessories", price: 16, hue: 55, featured: false, image: "img/images (12).jpg", description: "Replacement coils and seals for compatible rebuildable and serviceable devices." },
  { id: 13, name: "Gold Pod Cartridge", category: "Pods & Cartridges", price: 14, hue: 45, featured: false, image: "img/images (13).jpg", description: "Adult-only replacement cartridge in a compact pod format." },
  { id: 14, name: "Four-Color Disposable Set", category: "Disposable Vapes", price: 36, hue: 280, featured: false, image: "img/images (14).jpg", description: "A four-piece adult-only disposable vape selection. Nicotine warning: highly addictive." },
  { id: 15, name: "Night Color Pod Collection", category: "Pod Systems", price: 48, hue: 205, featured: false, image: "img/images (15).jpg", description: "Adult-only pod devices in multiple colors and compact designs." },
  { id: 16, name: "Colorway Pod Kit", category: "Pod Systems", price: 52, hue: 330, featured: false, image: "img/images (16).jpg", description: "A complete adult-only pod kit with interchangeable components." },
  { id: 17, name: "Compact Black Pod", category: "Pod Systems", price: 38, hue: 220, featured: false, image: "img/images (17).jpg", description: "A compact adult-only pod device with a detachable cartridge." },
  { id: 18, name: "Dual Pod System", category: "Pod Systems", price: 65, hue: 150, featured: true, image: "img/images (18).jpg", description: "A rechargeable adult-only dual pod system with clear cartridge windows." },
  { id: 19, name: "STLTH Navy Open Device Kit", category: "Pod Systems", price: 58, hue: 215, featured: true, image: "img/STLTH-OPEN-DEVICE-KIT-_CRC_-NAVY.avif", description: "A rechargeable adult-only navy pod device kit. Age verification required." },
  { id: 20, name: "Classic Condoms — Pack of 3", category: "Condoms", price: 5, hue: 195, featured: true, image: "img/1 (1).jpg", description: "Latex condoms for contraception and protection from sexually transmitted infections." },
  { id: 21, name: "Extra Safe Condoms — Pack of 12", category: "Condoms", price: 12, hue: 205, featured: false, image: "img/images (20).jpg", description: "Lubricated latex condoms in a convenient larger pack." },
  { id: 22, name: "Non-Latex Condoms — Pack of 6", category: "Condoms", price: 10, hue: 220, featured: false, image: "img/images (22).jpg", description: "A non-latex condom option for people with latex sensitivity." },
  { id: 23, name: "Premium Flavored Condoms — 13 Pack", category: "Condoms", price: 15, hue: 330, featured: false, image: "img/images (19).jpg", description: "Flavored premium latex condoms in a 13-count pack." },
  { id: 24, name: "Classic Silicone Dildo", category: "Dildos", price: 32, hue: 330, featured: true, image: "img/images (29).jpg", description: "Adult-only body-safe silicone product with a smooth, easy-clean surface." },
  { id: 25, name: "Textured Silicone Dildo", category: "Dildos", price: 38, hue: 280, featured: false, image: "img/images (30).jpg", description: "Adult-only textured silicone product designed for personal use." },
  { id: 26, name: "Compact Suction Dildo", category: "Dildos", price: 28, hue: 210, featured: false, image: "img/images (31).jpg", description: "Adult-only compact silicone product with a suction base for stable placement." },
  { id: 27, name: "Chocolate Protein Shake", category: "Protein Shakes", price: 24, hue: 25, featured: true, image: "img/images (24).jpg", description: "Ready-to-drink chocolate protein shake with a creamy flavor." },
  { id: 28, name: "Vanilla Protein Shake", category: "Protein Shakes", price: 24, hue: 55, featured: false, image: "img/images (25).jpg", description: "Ready-to-drink vanilla protein shake for convenient daily nutrition." },
  { id: 29, name: "Strawberry Protein Shake", category: "Protein Shakes", price: 24, hue: 350, featured: false, image: "img/images (27).jpg", description: "Ready-to-drink strawberry protein shake in a convenient bottle." },
  { id: 30, name: "Large Whey Protein Tub", category: "Protein Shakes", price: 42, hue: 20, featured: false, image: "img/images (26).jpg", description: "Large whey protein tub for shakes and post-workout nutrition." },
  { id: 31, name: "Serious Mass Protein", category: "Protein Shakes", price: 48, hue: 120, featured: false, image: "img/download.webp", description: "High-calorie mass-gaining protein powder for dietary use." },
  { id: 32, name: "Silicone Textured Dildo", category: "Dildos", price: 36, hue: 320, featured: false, image: "img/images (32).jpg", description: "Adult-only silicone dildo with detailed texture and a flexible shape." },
  { id: 33, name: "Colorful Dildo Set", category: "Dildos", price: 45, hue: 350, featured: false, image: "img/images (33).jpg", description: "Adult-only colorful dildo set with several sizes and styles." },
  { id: 34, name: "Suction Cup Dildo", category: "Dildos", price: 34, hue: 220, featured: false, image: "img/images (34).jpg", description: "Adult-only suction-cup dildo designed for hands-free placement." },
  { id: 35, name: "Dual-Shape Dildo", category: "Dildos", price: 40, hue: 330, featured: false, image: "img/images (35).jpg", description: "Adult-only dual-shape silicone dildo with a flexible body." },
  { id: 36, name: "Textured Dual Dildo", category: "Dildos", price: 44, hue: 300, featured: false, image: "img/images (36).jpg", description: "Adult-only textured dual dildo with remote-control compatibility." },
  { id: 37, name: "5-in-1 Vibrating Dildo", category: "Dildos", price: 52, hue: 350, featured: true, image: "img/Realistic-Dildos-Vibrator-Thrusting-Dildo-Big-Penis-Dick-Sexy-Adult-Vibrating-Remote-Control-Anal-Vaginal-Stimulation-Sex-Toy-for-Women.webp", description: "Adult-only 5-in-1 vibrating dildo with remote and heating features." },
  { id: 38, name: "Zackso Himi Dildo", category: "Dildos", price: 39, hue: 340, featured: false, image: "img/zacksohimidildo-8942810.webp", description: "Adult-only silicone dildo with a stable suction base." },
  { id: 39, name: "SKYN Large Condoms", category: "Condoms", price: 16, hue: 240, featured: false, image: "img/images (21).jpg", description: "Large-size lubricated condoms in a 80-count assortment." },
  { id: 40, name: "Magnum Large Condoms", category: "Condoms", price: 18, hue: 40, featured: false, image: "img/images (23).jpg", description: "Large-size lubricated condoms in a protective retail box." },
  { id: 41, name: "100-Serving Whey Protein", category: "Protein Shakes", price: 46, hue: 30, featured: false, image: "img/images (28).jpg", description: "Whey protein powder with 100 servings for shakes and meal routines." },
  { id: 42, name: "Portable Pod Starter Kit", category: "Pod Systems", price: 60, hue: 215, featured: false, image: "img/durb_RRWI0X9EPEDY.avif", description: "Adult-only portable pod starter kit for compatible vaping devices." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "$" + n.toFixed(2);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
