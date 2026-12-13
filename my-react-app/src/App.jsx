import { useState } from "react";
import "./style.css";

const GALLERY_ITEMS = [
  {
    src: "/images/bb.jpg",
    alt: "Farmer carrying a woven basket full of freshly harvested leafy green vegetables",
    title: "1. Leafy Vegetable Harvesting",
    activity: "Gathering freshly picked leafy greens in a woven farm basket right from the field.",
    character: "Supports continuous leaf regrowth and high-density intercropping alongside cassava for steady household nutrition and market supply."
  },
  {
    src: "/images/cc.jpg",
    alt: "Farmer carrying a basket of leafy greens on her head with a hoe over her shoulder",
    title: "2. Field Transport & Tool Readiness",
    activity: "Transporting harvested leafy vegetables from the garden while carrying a hand hoe after tending the rows.",
    character: "Combines timely harvest handling with manual weeding and soil aeration to keep crop beds loose and weed-free."
  },
  {
    src: "/images/durk.jpg",
    alt: "Farmer holding a crate of freshly harvested tomatoes, cucumbers, and carrots",
    title: "3. Sorted Mixed-Vegetable Crate",
    activity: "Holding a harvest crate neatly packed with vine-ripened tomatoes, cucumbers, and bunched carrots.",
    character: "Demonstrates crop diversification and careful post-harvest sorting to reduce bruising and extend shelf life."
  },
  {
    src: "/images/ff.jpg",
    alt: "Farmer's hands pulling a bunch of fresh red radishes directly from enriched soil",
    title: "4. Root Crop Harvesting (Red Radishes)",
    activity: "Pulling mature, bright red radishes cleanly out of dark, fertile garden soil.",
    character: "Highlights soil enrichment and loose, well-structured beds that allow fast-maturing root crops to swell evenly without cracking."
  },
  {
    src: "/images/gg.jpg",
    alt: "Farmer inspecting fresh green broccoli heads among leafy plants",
    title: "5. Broccoli Inspection & Selective Picking",
    activity: "Closely inspecting developing broccoli crowns among broad green leaves before cutting.",
    character: "Reflects Integrated Pest Management (IPM) and regular crop scouting to catch pests early and harvest heads at peak firmness."
  },
  {
    src: "/images/jj.jpg",
    alt: "Farmer sorting freshly harvested carrots and red tomatoes over a woven basket in the field",
    title: "6. On-Field Sorting of Carrots & Tomatoes",
    activity: "Bundling freshly pulled carrots with green tops alongside ripe red tomatoes in the field.",
    character: "Shows high-yield horticultural management where nutrient-balanced soil produces uniform root size and rich fruit color."
  },
  {
    src: "/images/kk.jpg",
    alt: "Young farmer kneeling in the field clearing weeds and preparing soil with a wooden tool",
    title: "7. Land Clearing & Weed Control",
    activity: "Working between young crop rows to clear unwanted vegetation and loosen topsoil.",
    character: "Reduces competition for water and soil nutrients while lowering pest habitats without heavy chemical herbicides."
  },
  {
    src: "/images/nn.jpg",
    alt: "Young farmer examining a developing maize cob on a tall green stalk",
    title: "8. Maize Ear & Stalk Health Monitoring",
    activity: "Inspecting a growing maize cob directly on the stalk in a dense maize field.",
    character: "Illustrates crop trait monitoring for strong stalks, healthy grain fill, and resistance to stalk borers and dry spells."
  },
  {
    src: "/images/nnn.jpg",
    alt: "Farmer harvesting ripe yellow bell peppers and red tomatoes in an open field",
    title: "9. Harvesting Ripe Yellow Peppers & Tomatoes",
    activity: "Hand-picking bright yellow bell peppers alongside ripe red tomatoes in a thriving field.",
    character: "Showcases improved fruiting varieties bred for vibrant color, thick fruit walls, and consistent yields across warm climates."
  },
  {
    src: "/images/ozil.jpg",
    alt: "Two farmers working inside a hoop greenhouse with mulched beds and drip irrigation lines",
    title: "10. Protected Greenhouse & Drip Irrigation Farming",
    activity: "Carrying a crate of harvested vegetables inside a high-tunnel greenhouse while another farmer tends planted rows along drip irrigation lines.",
    character: "Combines protected cultivation, plastic mulch, and drip irrigation to control microclimate, conserve water, and boost year-round yields."
  }
];

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    topic: "general",
    message: ""
  });
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage("Sending message...");

    try {
      const response = await fetch("http://localhost/agri_backend/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const result = await response.json();

      if (result.success) {
        setStatusMessage("Message saved successfully! We will contact you soon.");
        setFormData({ full_name: "", email: "", phone: "", topic: "general", message: "" });
      } else {
        setStatusMessage("Error: " + (result.error || "Could not save message."));
      }
    } catch {
      setStatusMessage("Could not connect to backend. Make sure XAMPP Apache & MySQL are running.");
    }
  };

  return (
    <div>
      {/* Shared Navigation Bar */}
      <ul className="nav-menu">
        <li className="nav-item">
          <a href="#home" onClick={(e) => { e.preventDefault(); setActivePage("home"); }}>HOME</a>
        </li>
        <li className="nav-item">
          <a href="#about" onClick={(e) => { e.preventDefault(); setActivePage("about"); }}>ABOUT</a>
        </li>
        <li className="nav-item">
          <a href="#contact" onClick={(e) => { e.preventDefault(); setActivePage("contact"); }}>CONTACT</a>
        </li>
        <li className="nav-item">
          <a href="#menu" onClick={(e) => { e.preventDefault(); setActivePage("menu"); }}>MENU</a>
        </li>
        <li className="nav-item">
          <a href="#gallery" onClick={(e) => { e.preventDefault(); setActivePage("gallery"); }}>GALLERY</a>
        </li>
      </ul>

      {/* Shared Social Icons */}
      <div className="social-links">
        <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
          <i className="fa-brands fa-instagram"></i>
        </a>
        <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
          <i className="fa-brands fa-youtube"></i>
        </a>
      </div>

      {/* HOME PAGE */}
      {activePage === "home" && (
        <main>
          <h1>AGRICULTURAL MODIFICATIONS.</h1>
          <hr />
          <p>Agricultural modifications are the deliberate changes made to farming methods, crops, livestock, and surrounding environments to boost productivity and resilience.</p>
          <p>These adjustments range from ancient practices like selective breeding and terrace farming to modern innovations such as genetic engineering, precision irrigation, and soil enrichment. They allow farmers to overcome harsh climates, resist pests, and maximize yields on limited land.</p>
          <p>By adapting traditional farming to meet modern demands, agricultural modifications ensure global food security while reducing the environmental footprint of food production.</p>

          <h2>TYPES OF AGRICULTURAL MODIFICATIONS</h2>
          <ul>
            <li><strong>Genetic Engineering:</strong> The manipulation of an organism&apos;s DNA to enhance desirable traits, such as pest resistance or increased nutritional value.</li>
            <li><strong>Precision Agriculture:</strong> The use of technology, such as GPS and sensors, to monitor and optimize crop growth, soil health, and resource usage.</li>
            <li><strong>Soil Enrichment:</strong> The addition of organic matter, nutrients, or beneficial microorganisms to improve soil fertility and structure.</li>
            <li><strong>Water Management:</strong> Techniques such as drip irrigation, rainwater harvesting, and water recycling to conserve water and ensure efficient usage.</li>
            <li><strong>Integrated Pest Management (IPM):</strong> A holistic approach to pest control that combines biological, cultural, and chemical methods to minimize damage while reducing environmental impact.</li>
          </ul>

          <p>Agriculture is practiced in different countries as listed in the table below.</p>
          <h2>COUNTRIES WHICH PRACTICE AGRICULTURE:</h2>
          <table>
            <thead>
              <tr>
                <th>COUNTRY</th>
                <th>AGRICULTURE</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>INDIA</td><td>WHEAT, RICE, SUGAR CANE</td></tr>
              <tr><td>USA</td><td>CORN, SOYBEANS, COTTON</td></tr>
              <tr><td>CHINA</td><td>PORK, RICE, VEGETABLES</td></tr>
              <tr><td>UGANDA</td><td>BANANAS, COFFEE, SUGAR CANE</td></tr>
            </tbody>
          </table>
        </main>
      )}

      {/* ABOUT PAGE */}
      {activePage === "about" && (
        <main>
          <h1>ABOUT AGRICULTURAL MODIFICATIONS</h1>
          <hr />
          <section className="about-intro">
            <h2>WHO WE ARE</h2>
            <p>We are an agricultural innovation platform dedicated to educating farmers, students, and agribusinesses on practical agricultural modifications that improve crop yields, livestock health, and environmental sustainability.</p>
            <p>By bridging traditional farming knowledge with modern scientific and technological advancements, we help farming communities adapt to changing climates, resist pests, and make the most of available land and water resources.</p>
          </section>

          <section className="about-mission">
            <h2>OUR MISSION &amp; VISION</h2>
            <p><strong>Our Mission:</strong> To empower farmers and communities with accessible knowledge and proven agricultural modifications that boost food production while protecting the environment.</p>
            <p><strong>Our Vision:</strong> A resilient, sustainable agricultural future where modern farming innovations ensure food security across Uganda and around the world.</p>
          </section>

          <section className="about-values">
            <h2>OUR CORE VALUES</h2>
            <table>
              <thead>
                <tr>
                  <th>VALUE</th>
                  <th>HOW WE APPLY IT</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>SUSTAINABILITY</td><td>Encouraging farming methods that protect soil health, water supplies, and biodiversity.</td></tr>
                <tr><td>INNOVATION</td><td>Embracing modern tools, biotechnology, and data-driven farming to solve real challenges.</td></tr>
                <tr><td>ACCESSIBILITY</td><td>Presenting agricultural science in simple, practical ways that every farmer can apply.</td></tr>
                <tr><td>FOOD SECURITY</td><td>Supporting higher yields and stronger resilience to feed growing communities.</td></tr>
              </tbody>
            </table>
          </section>
        </main>
      )}

      {/* MENU PAGE */}
      {activePage === "menu" && (
        <main>
          <h1>AGRICULTURAL MODIFICATIONS MENU</h1>
          <hr />
          <p>Explore our categories of agricultural modifications designed to improve crop productivity, conserve water, enrich soil, and strengthen resilience across different farming setups.</p>

          <section className="menu-category">
            <h2>CROP &amp; GENETIC MODIFICATIONS</h2>
            <ul>
              <li><strong>Pest-Resistant &amp; High-Yield Varieties:</strong> Crop traits selected or modified to resist common pests, diseases, and lodging while increasing harvest output.</li>
              <li><strong>Drought-Tolerant Seed &amp; Crop Selection:</strong> Varieties suited to dry spells and irregular rainfall, ideal for maize, beans, millet, and cassava.</li>
              <li><strong>Nutritional Enhancement:</strong> Biofortified or improved crop lines aimed at higher nutrient density for healthier food production.</li>
            </ul>
          </section>

          <section className="menu-category">
            <h2>SOIL &amp; WATER MODIFICATIONS</h2>
            <ul>
              <li><strong>Soil Enrichment &amp; Composting:</strong> Adding organic matter, manure, cover crops, and beneficial microbes to restore soil structure and fertility.</li>
              <li><strong>Drip Irrigation Systems:</strong> Delivering water slowly and directly to plant roots to cut evaporation and save water.</li>
              <li><strong>Integrated Pest Management (IPM):</strong> Combining natural predators, crop rotation, traps, and targeted treatments to reduce pest damage sustainably.</li>
            </ul>
          </section>
        </main>
      )}

      {/* GALLERY PAGE */}
      {activePage === "gallery" && (
        <main>
          <h1>AGRICULTURAL MODIFICATIONS GALLERY</h1>
          <hr />
          <p>Explore our field activities below, showcasing soil preparation, crop inspection, protected greenhouse cultivation, and harvesting of improved produce.</p>

          <section className="gallery-section">
            <h2>FIELD ACTIVITIES &amp; CROP PRODUCTION</h2>
            <div className="gallery-grid">
              {GALLERY_ITEMS.map((item, index) => (
                <figure className="gallery-item" key={index}>
                  <img src={item.src} alt={item.alt} />
                  <figcaption>
                    <h3>{item.title}</h3>
                    <p><strong>Activity:</strong> {item.activity}</p>
                    <p><strong>Modification Character:</strong> {item.character}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* CONTACT PAGE */}
      {activePage === "contact" && (
        <main>
          <h1>CONTACT US</h1>
          <hr />
          <p>Reach out to us for questions about agricultural modifications, farming consultations, training sessions, or partnership opportunities.</p>

          <section className="contact-form-section">
            <h2>SEND A MESSAGE</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="full-name">Full Name</label>
                <input type="text" id="full-name" name="full_name" value={formData.full_name} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} />
              </div>

              <div className="form-group">
                <label htmlFor="topic">Modification Topic</label>
                <select id="topic" name="topic" value={formData.topic} onChange={handleChange}>
                  <option value="general">General Inquiry</option>
                  <option value="genetic-breeding">Crop &amp; Genetic Modifications</option>
                  <option value="soil-land">Soil &amp; Land Modifications</option>
                  <option value="water-management">Water Management &amp; Irrigation</option>
                  <option value="pest-management">Integrated Pest Management (IPM)</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required />
              </div>

              <button type="submit" className="submit-btn">SEND MESSAGE</button>
              {statusMessage && <p><strong>{statusMessage}</strong></p>}
            </form>
          </section>
        </main>
      )}
    </div>
  );
}