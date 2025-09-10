import { Link } from "react-router-dom";
import RatingStars from "./RatingStars.jsx";

const card = {
  background: "#fdfdfd", // soft off-white
  border: "1px solid #e0e0e0", // light gray border
  borderRadius: 14,
  padding: 16,
  display: "flex",
  gap: 14,
  boxShadow: "0 2px 4px rgba(0,0,0,0.03)" // subtle shadow
};

export default function BookCard({ book }) {
  return (
    <div style={card}>
      <img
        src={book.coverUrl || "https://via.placeholder.com/80x120?text=No+Cover"}
        alt={book.title}
        width={80}
        height={120}
        style={{ borderRadius: 8, objectFit: "cover", backgroundColor: "#f0f0f0" }}
      />
      <div style={{ flex: 1 }}>
        <Link to={`/books/${book._id}`} style={{ textDecoration: "none", color: "#2c2c2c" }}>
          <h3 style={{ margin: "4px 0 6px 0", color: "#444" }}>{book.title}</h3>
        </Link>
        <div style={{ color: "#777", fontSize: 14, marginBottom: 6 }}>by {book.author}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <RatingStars value={book.averageRating || 0} />
          <small style={{ color: "#999" }}>({book.reviewCount || 0})</small>
        </div>
        <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {(book.genres || []).slice(0, 3).map((g) => (
            <span
              key={g}
              style={{
                background: "#e8f0fe", // soft blue
                color: "#3b5998", // muted blue text
                padding: "2px 8px",
                borderRadius: 999,
                fontSize: 12
              }}
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}