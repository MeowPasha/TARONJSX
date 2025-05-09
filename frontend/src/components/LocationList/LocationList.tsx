import { LikeCounter } from "../LikeCounter/LikeCounter";

const locations = [
    {
      id: 1,
      name: "Rooftop Alexanderplatz",
      street: "Alexanderstraße 1",
      zip: "10178",
      city: "Berlin",
      category: "Rooftop",
      imageUrl: "https://via.placeholder.com/100"
    },
    {
      id: 2,
      name: "Park Tempelhofer Feld",
      street: "Tempelhofer Damm 1",
      zip: "12101",
      city: "Berlin",
      category: "Open Space",
      imageUrl: "" // null
    }
  ];
  
  export function LocationList() {
    return (
      <div className="location-list">
        <h2>Available Locations</h2>
        <ul>
          {locations.map((loc) => (
            <li key={loc.id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
              <h3>{loc.name}</h3>
              <p><strong>Address:</strong> {loc.street}, {loc.zip} {loc.city}</p>
              <p><strong>Category:</strong> {loc.category}</p>
              <LikeCounter/>
              {loc.imageUrl ? (
                <img src={loc.imageUrl} alt={loc.name} style={{ width: '100px' }} />
              ) : (
                <p style={{ fontStyle: 'italic' }}>Kein Bild vorhanden!</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  }