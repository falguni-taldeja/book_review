export default function RatingStars({ value = 0, onChange, size = 20, editable = false }) {
  const stars = [1, 2, 3, 4, 5];
  const activeColor = "#f4c95d";     // soft gold
  const inactiveColor = "#e0e0e0";   // light gray

  return (
    <div style={{ display: "flex", alignItems: "center" }}>
      {stars.map((s) => (
        <span
          key={s}
          onClick={editable ? () => onChange?.(s) : undefined}
          style={{
            cursor: editable ? "pointer" : "default",
            color: s <= value ? activeColor : inactiveColor,
            fontSize: size,
            marginRight: 4,
            transition: "color 0.2s ease"
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}