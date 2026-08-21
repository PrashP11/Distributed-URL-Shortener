import "./StatsCards.css";

const formatNumber = (value) => {
  return new Intl.NumberFormat("en-IN").format(value);
};

function StatsCards({
  stats = {
    totalUrls: 1254,
    totalClicks: 28946,
    activeUrls: 1102,
    expiredUrls: 152,
  },
  loading = false,
}) {
  const cards = [
    {
      id: "total-urls",
      title: "Total URLs",
      value: stats.totalUrls,
      icon: "🔗",
      color: "blue",
      description: "URLs created",
    },

    {
      id: "total-clicks",
      title: "Total Clicks",
      value: stats.totalClicks,
      icon: "📈",
      color: "green",
      description: "Total redirects",
    },

    {
      id: "active-urls",
      title: "Active URLs",
      value: stats.activeUrls,
      icon: "🟢",
      color: "purple",
      description: "Currently active",
    },

    {
      id: "expired-urls",
      title: "Expired",
      value: stats.expiredUrls,
      icon: "⏳",
      color: "orange",
      description: "No longer active",
    },
  ];

  return (
    <section
      className="statsSection"
      aria-label="URL statistics"
    >
      <div className="statsHeader">
        <div>
          <h2>Overview</h2>

          <p>
            Monitor your URL shortening activity
          </p>
        </div>

        <span className="liveIndicator">
          <span className="liveDot"></span>
          Live
        </span>
      </div>

      <div className="statsContainer">
        {cards.map((card) => (
          <div
            className={`statCard ${card.color}`}
            key={card.id}
          >
            {/* Icon */}

            <div className="statIcon">
              {card.icon}
            </div>

            {/* Content */}

            <div className="statContent">

              <p className="statTitle">
                {card.title}
              </p>

              {loading ? (
                <div className="statSkeleton">
                  <span></span>
                </div>
              ) : (
                <h3 className="statValue">
                  {formatNumber(card.value)}
                </h3>
              )}

              <p className="statDescription">
                {card.description}
              </p>

            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default StatsCards;