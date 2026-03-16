export default function BtnToggle({
  className,
  text,
  onClick,
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${className} flex justify-center items-center gap-2`}
    >
      <p>{text}</p>
    </button>
  );
}
