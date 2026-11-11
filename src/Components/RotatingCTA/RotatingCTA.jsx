import { useRotatingContact } from "../../lib/contactRotation";

const RotatingCTA = ({
  children,
  className = "",
  fallbackText = "Konsultasi Sekarang",
  ...props
}) => {
  const { contact, finalUrl, rotateContact } = useRotatingContact();

  if (!contact || !finalUrl) {
    return (
      <span className={`${className} is-disabled`} aria-disabled="true">
        {children || fallbackText}
      </span>
    );
  }

  return (
    <a
      {...props}
      href={finalUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={(event) => {
        props.onClick?.(event);

        if (!event.defaultPrevented) {
          // Link saat ini tetap menuju CS yang diklik.
          // CS berikutnya disiapkan setelah klik.
          rotateContact();
        }
      }}>
      {children || fallbackText}
    </a>
  );
};

export default RotatingCTA;
