const rates = [
  { length: "30 Minute lessons", price: "$175" },
  { length: "45 Minute lessons", price: "$200" },
  { length: "60 Minute lessons", price: "$225" },
];

// Shown on the home page and the Pricing page, so prices only need changing here.
export function Rates() {
  return (
    <dl className="rates">
      {rates.map(({ length, price }) => (
        <div className="rate" key={length}>
          <dt className="rate__length">{length}</dt>
          <dd className="rate__price">
            <span className="rate__amount">{price}</span>
            <span className="rate__unit">/month</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
