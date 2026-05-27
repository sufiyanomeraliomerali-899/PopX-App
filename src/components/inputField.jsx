export const InputField = ({
  id,
  label,
  type = "text",
  placeholder,
  className = "",
}) => {
  return (
    <div className="input-group">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        className={className}
        id={id}
      />
    </div>
  );
};
