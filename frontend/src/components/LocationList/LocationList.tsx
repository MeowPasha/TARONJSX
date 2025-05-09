export function LocationList() {
    return (
        <div className="location-list">
          {location.map((loc) => (
            <div key={loc.id} className="location-card">
              <h2>{loc.name}</h2>
              <p><strong>Adresse:</strong> {loc.street}, {loc.zip} {loc.city}</p>
              <p><strong>Kategorie:</strong> {loc.category}</p>
              {loc.imageUrl ? (
                <img src={loc.imageUrl} alt={loc.name} width={200} />
              ) : (
                <p><em>Kein Bild vorhanden!</em></p>
              )}
            </div>
          ))}
        </div>
      );
}