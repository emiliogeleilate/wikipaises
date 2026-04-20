import { useNavigate } from 'react-router-dom';

function Card({ country }) {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/country/${country.cca3}`)}
      style={{ border: '1px solid #ddd', borderRadius: '12px', padding: '15px', cursor: 'pointer' }}
    >
      <img src={country.flags.svg} alt={country.name.common} style={{ width: '100%', borderRadius: '8px' }} />
      <h3>{country.name.common}</h3>
      <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
      <p><strong>Região:</strong> {country.region}</p>
      <p><strong>População:</strong> {country.population.toLocaleString()}</p>
    </div>
  );
}

export default Card;