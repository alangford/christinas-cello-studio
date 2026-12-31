const rates = [
  { length: "30 minute lessons", price: "$175" },
  { length: "45 minute lessons", price: "$200", note: "What I recommend for most students" },
  { length: "60 minute lessons", price: "$225" },
];

// Shown on the home page and the Pricing page, so prices only need changing here.
export function Rates() {
  return (
    <dl className="rates">
      {rates.map(({ length, price, note }) => (
        <div className={note ? "rate rate--pick" : "rate"} key={length}>
          <dt className="rate__length">{length}</dt>
          <dd className="rate__price">
            <span className="rate__amount">{price}</span>
            <span className="rate__unit">/month</span>
          </dd>
          {note && <dd className="rate__note">{note}</dd>}
        </div>
      ))}
    </dl>
  );
}
