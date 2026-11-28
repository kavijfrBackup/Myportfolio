import { useNavigate } from "react-router-dom";
import CircularGallery from "../components/CircularGallery";
import { interactions } from "../data/interactions";
import "./Production.css";

const logos = {
  "arqeno-website": "/production/arqeno.png",
  "isuru-villa": "/production/isuru-villa.webp",
  "bossone-lk": "/production/bossone.jpg",
  "slf-health-service-union": "/production/slf.jpeg"
};

const galleryItems = interactions.map(project => ({
  id: project.id,
  image: logos[project.id],
  text: project.name,
  alt: `${project.name} logo`,
  description: project.subtitle
}));

export default function Interactions() {
  const navigate = useNavigate();

  return (
    <section className="production-page">
      <header className="production-heading">
        <h1>Production</h1>
        <p>Commercial work, collaborations, and systems built for real-world use.</p>
      </header>

      <div className="production-gallery">
        <CircularGallery
          items={galleryItems}
          bend={4}
          textColor="#ffffff"
          borderRadius={0.06}
          scrollSpeed={2}
          scrollEase={0.05}
          itemSize={1.05}
          itemAspect={1}
          gap={0.28}
          grayscale={false}
          shadow={0}
          openOnClick={false}
          autoScroll={0}
          onItemClick={item => navigate(`/production/${item.id}`)}
          aria-label="Commercial projects"
        />
      </div>

      <p className="production-hint">
        Drag or scroll to explore · Select a project to view details
      </p>
    </section>
  );
}
