export const Card = ({ title, items }) => {
  console.log("items from card: ", items);
  return (
    <div className="card">
      <h3>{title}</h3>
      <div style={{ width: "100%", borderBottom: "2px solid white" }}></div>
      <div className="items">
        {items.map((el, index) => {
          return (
            <div className="item" key={index}>
              {el}
              <div className="card-ctr">
                <button>✅</button>
                <button>❌</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
