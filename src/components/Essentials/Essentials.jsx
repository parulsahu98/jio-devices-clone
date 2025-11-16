import "./Essentials.css";

const Essentials = () => {
  return (
    <section className="essentials-section">
      <div className="essentials-container">
        <div className="essentials-header">
          <h2 className="essentials-title">Yet to book your JioHome?</h2>
          <p className="essentials-subtitle">
            Here are the essentials that come packed with your JioHome to get
            you started.
          </p>
        </div>

        <div className="essentials-block">
          <div className="essentials-image-wrapper">
            <img
              src="https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jioax6000-t-2x3.webp"
              alt="Jio Set Top Box"
              className="essentials-image"
            />
          </div>
          <div className="essentials-content">
            <p className="essentials-label">Jio Set Top Box</p>
            <h3 className="essentials-heading">Unbox full-On entertainment</h3>
            <p className="essentials-description">
              With your JioHome, you get a Jio Set Top Box absolutely free. It's
              the heart of your home entertainment setup, turning any TV into a
              digital powerhouse with 1,000+ live TV channels and 15+ OTT apps
              to explore.
            </p>
          </div>
        </div>

        <div className="essentials-block reverse">
          <div className="essentials-content">
            <p className="essentials-label">JioRemote</p>
            <h3 className="essentials-heading">
              Speak and surf TV and OTT content
            </h3>
            <p className="essentials-description">
              Control your TV with ease. Your JioRemote lets you speak and
              search in 27 Indian languages, surf content effortlessly, and
              enjoy quick access to favourite channels with smart pre-set
              hotkeys.
            </p>
          </div>
          <div className="essentials-image-wrapper">
            <img
              src="https://myjiostatic.cdn.jio.com/cms/assets/revamp-device-library/jiobluetooth-controller-t-2x3.webp"
              alt="JioRemote"
              className="essentials-image"
            />
          </div>
        </div>

        <div className="essentials-block">
          <div className="essentials-image-wrapper">
            <img
              src="https://jep-asset.akamaized.net/cms/assets/jiohome-device/installation.webp"
              alt="Installation Offer"
              className="essentials-image"
            />
          </div>
          <div className="essentials-content">
            <p className="essentials-label">Installation Offer</p>
            <h3 className="essentials-heading">
              Get an annual plan for <span className="highlight">FREE</span>{" "}
              installation
            </h3>
            <p className="essentials-description">
              Start your JioHome journey on a delightful note. Book your new
              connection and go for an annual JioHome plan to begin. With that,
              your installation fee, worth ₹1,000, is completely free.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Essentials;
