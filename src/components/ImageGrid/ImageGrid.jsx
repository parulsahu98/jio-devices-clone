import "./ImageGrid.css";

const ImageGrid = () => {
  const images = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=400&fit=crop",
      bgColor: "#FF6B35",
      alt: "Family watching TV",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
      bgColor: "#9B59B6",
      alt: "Remote control",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
      bgColor: "#2ECC71",
      alt: "Game controller",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=400&fit=crop",
      bgColor: "#E74C3C",
      alt: "Gaming scene",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop",
      bgColor: "#FF6B35",
      alt: "Set-top box",
    },
    {
      id: 6,
      image:
        "https://img.freepik.com/premium-photo/father-son-with-popcorn-watching-tv-home_380164-221567.jpg",
      bgColor: "#3498DB",
      alt: "Father and son",
    },
  ];

  return (
    <section className="image-grid-section">
      <div className="image-grid-container">
        <div className="image-grid">
          {images.map((item) => (
            <div
              key={item.id}
              className="image-card"
              style={{ backgroundColor: item.bgColor }}
            >
              <img src={item.image} alt={item.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGrid;
