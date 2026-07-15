export default function Ship({ shipRef }) {
  return (
    <div className="ship" ref={shipRef}>
      <div className="bob">
        <svg width="92" height="60" viewBox="0 0 92 60">
          <ellipse cx="46" cy="38" rx="40" ry="13" fill="#c8cfda" />
          <ellipse cx="46" cy="34" rx="40" ry="12" fill="#e9edf2" />
          <circle cx="46" cy="22" r="15" fill="rgba(140,220,255,.45)" stroke="#bfe8ff" strokeWidth="2" />
          <ellipse cx="46" cy="49" rx="14" ry="4" fill="rgba(126,240,200,.5)" />
        </svg>
      </div>
    </div>
  );
}
