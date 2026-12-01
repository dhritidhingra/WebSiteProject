import menuItems from '../data/menuItems.json';

const SECTIONS = [
  {
    key: 'pastries',
    title: 'Cakes & Pastries',
    subtitle: 'Delicate, buttery layers and rich house-made cream cakes baked fresh every morning.',
    dark: false,
  },
  {
    key: 'savory',
    title: 'Artisan Savory Breads & Bakes',
    subtitle: 'Warm, hearth-baked savory specialties packed with bold spices, cheeses, and smoked bacon.',
    dark: true,
  },
  {
    key: 'fusion',
    title: 'Global Classics & Indian Fusion',
    subtitle: 'Signature tiramisu, tres leches, and unique desserts infused with traditional Indian spices.',
    dark: false,
  },
  {
    key: 'coffee',
    title: 'Specialty Coffees & Espresso',
    subtitle: 'Single-origin roasts and masterfully pulled shots crafted by expert baristas.',
    dark: true,
  },
  {
    key: 'tea',
    title: 'Teas & Botanical Infusions',
    subtitle: 'Soothing organic loose-leaf teas, authentic chai, and iced botanical blends.',
    dark: false,
  },
  {
    key: 'bites',
    title: 'Small Bite-Sized Desserts',
    subtitle: 'Delightful miniature treats and macarons perfect for sampling or gifting.',
    dark: true,
  },
];

export default function Menu() {
  return (
    <>
      <section className="page-banner">
        <div className="container text-center">
          <span className="brand-badge">Freshly Prepared Daily</span>
          <h1 className="page-title">Brew &amp; Blossom Menu</h1>
          <p className="page-description">
            Explore our full selection of handcrafted coffees, teas, artisan breads, and boutique desserts.
          </p>
        </div>
      </section>

      <main className="menu-main-wrapper">
        {SECTIONS.map((sec) => {
          const items = menuItems.filter((item) => item.section_key === sec.key);
          return (
            <section
              key={sec.key}
              className={`menu-section ${sec.dark ? 'dark-section' : 'light-section'}`}
            >
              <div className="container">
                <div className={`menu-category-header ${sec.dark ? 'dark-header' : ''}`}>
                  <h2>{sec.title}</h2>
                  <p>{sec.subtitle}</p>
                </div>
                <div className="menu-grid">
                  {items.map((item) => (
                    <div key={item.id} className={`menu-card ${sec.dark ? 'dark-card' : ''}`}>
                      <div className="menu-img-container">
                        <img src={item.image_path} alt={item.name} />
                      </div>
                      <div className="menu-card-body">
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <span className="menu-item-price">{item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </main>
    </>
  );
}