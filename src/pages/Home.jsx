import HomeIntroduction from "../components/HomeIntroduction";
import SamuraiArtwork from "../components/SamuraiArtwork";
import PortraitOrbit from "../components/PortraitOrbit";
import Dock from "../components/Dock";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

function Home() {
  const dockItems = [
    {
      label: "GitHub",
      icon: <FaGithub size={20} />,
      onClick: () =>
        window.open("https://github.com/kaviigfr", "_blank", "noopener,noreferrer")
    },
    {
      label: "LinkedIn",
      icon: <FaLinkedin size={20} />,
      onClick: () =>
        window.open("https://www.linkedin.com/in/kavijageethika", "_blank", "noopener,noreferrer")
    },
    {
      label: "Mail",
      icon: <Mail size={20} />,
      onClick: () => {
        window.location.href = "mailto:kavijageethika2006@gmail.com";
      }
    },
    {
      label: "Arqeno",
      icon: <img src="/arqeno-logo.png" alt="" width={20} height={20} />,
      onClick: () =>
        window.open("https://arqeno.work", "_blank", "noopener,noreferrer")
    }
  ];

  return (
    <section className="home-page">
      <SamuraiArtwork />

      <div className="home-content">
        <PortraitOrbit>
          <img
            className="profile-picture"
            src="/profile.png"
            alt="Professional portrait of Kavija Geethika"
            width={240}
            height={240}
          />
        </PortraitOrbit>

        <div className="hero-dock">
          <Dock
            items={dockItems}
            panelHeight={58}
            baseItemSize={42}
            magnification={58}
            distance={140}
            dockHeight={160}
          />
        </div>

        <div className="personal-introduction">
          <h1 className="personal-name">
            <span className="personal-name-prefix">
              Abesinghe Mudiyanselage
            </span>
            <span className="personal-name-main">
              Kavija Geethika
            </span>
          </h1>

          <p className="personal-position">
            Co-Founder &amp; CEO at{" "}
            <a
              href="https://arqeno.work"
              target="_blank"
              rel="noopener noreferrer"
            >
              ARQENO
            </a>
          </p>

          <div className="personal-education">
            <p>4th-Year Undergraduate</p>
            <a
              className="personal-institute"
              href="https://lnbti.lk/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/logos/lnbti.webp" alt="" />
              <span>LNBTI</span>
            </a>

            <div className="personal-country">
              <span className="ceylon-shine">Sri Lanka</span>
              <span className="golden-lion" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
      <HomeIntroduction />
    </section>
  );
}

export default Home;
