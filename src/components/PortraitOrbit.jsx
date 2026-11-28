import "./PortraitOrbit.css";

export default function PortraitOrbit({ children }) {
  return (
    <div className="portrait-orbit">
      {children}

      <div className="floating-role floating-role-right">
        <span>Aspiring Software</span>
        <span>Engineer</span>
      </div>

      <div className="floating-role floating-role-left">
        <span>Network &amp; Security</span>
        <span>Enthusiast</span>
      </div>
    </div>
  );
}
