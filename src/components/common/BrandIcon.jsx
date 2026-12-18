import "./BrandIcon.css";

export const robotImage = `${import.meta.env.BASE_URL}images/xylo-robot.png`;

function BrandIcon() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <img src={robotImage} width="853" height="1280" alt="" />
    </span>
  );
}

export default BrandIcon;
