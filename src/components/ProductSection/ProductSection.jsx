import "./ProductSection.css";
import ProductCard from "./ProductCard";

const ProductSection = () => {
  const products = [
    {
      id: 1,
      name: "Jio AX6000 Universal Wi-Fi 6 Router",
      image:
        "https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jioax6000-t-2x3.webp",
      currentPrice: "₹5,999",
      originalPrice: "₹14,999",
      discount: "60",
      badge: "NEW LAUNCH",
      hasLearnMore: true,
    },
    {
      id: 2,
      name: "Jio AX6000 Mesh Extender JE6801",
      image:
        "https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jioax6000-t-2x3.webp",
      currentPrice: "₹5,999",
      originalPrice: "₹14,999",
      discount: "60",
      badge: null,
      hasLearnMore: false,
    },
    {
      id: 3,
      name: "WiFi Mesh Extender JCM0112",
      image:
        "https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jiojcm0112-t-2x3.webp",
      currentPrice: "₹2,499",
      originalPrice: null,
      discount: null,
      badge: null,
      hasLearnMore: false,
    },
    {
      id: 4,
      name: "Jio Wi-Fi Router Pro",
      image:
        "https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jioextender6-t-2x3.webp",
      currentPrice: "₹3,999",
      originalPrice: "₹9,999",
      discount: "61",
      badge: null,
      hasLearnMore: false,
    },
    {
      id: 5,
      name: "Jio Gaming Controller",
      image:
        "https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jiobluetooth-controller-t-2x3.webp",
      currentPrice: "₹1,999",
      originalPrice: null,
      discount: null,
      badge: "TRENDING",
      hasLearnMore: false,
    },
    {
      id: 6,
      name: "Jio USB Camera",
      image:
        "https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jiocamera-t-2x-3.webp",
      currentPrice: "₹1,499",
      originalPrice: null,
      discount: null,
      badge: null,
      hasLearnMore: false,
    },
  ];

  return (
    <section className="product-section">
      <div className="product-section-container">
        <div className="product-section-header">
          <h2 className="product-section-title">
            From essentials to extras, you get everything here
          </h2>
          <p className="product-section-description">
            Shop Wi-Fi accessories, including extenders, gaming consoles, USB
            cameras, and more.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
