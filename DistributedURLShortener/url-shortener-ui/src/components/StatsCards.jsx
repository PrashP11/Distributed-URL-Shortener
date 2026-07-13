import "./StatsCards.css";

function StatsCards() {
  const cards = [
    {
      title: "Total URLs",
      value: "1,254",
      icon: "🔗",
      color: "blue",
    },
    {
      title: "Total Clicks",
      value: "28,946",
      icon: "📈",
      color: "green",
    },
    {
      title: "Active URLs",
      value: "1,102",
      icon: "🟢",
      color: "purple",
    },
    {
      title: "Expired",
      value: "152",
      icon: "⏳",
      color: "orange",
    },
  ];

  return (
    <div className="statsContainer">
      {cards.map((card, index) => (
        <div className={`statCard ${card.color}`} key={index}>
          <div className="statIcon">{card.icon}</div>

          <div>
            <h2>{card.value}</h2>

            <p>{card.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;
