import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

function Detail() {
  const { code } = useParams(); // Pega o código (ex: BRA) da URL
  const navigate = useNavigate();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Busca os detalhes específicos do país usando o código cca3
    api.get(`/alpha/${code}`)
      .then(response => {
        setCountry(response.data[0]);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao carregar detalhes:", err);
        setLoading(false);
      });
  }, [code]);

  if (loading) return <div style={{ padding: '40px' }}>Carregando detalhes...</div>;
  if (!country) return <div style={{ padding: '40px' }}>País não encontrado.</div>;

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate('/')}
        style={{ marginBottom: '20px', cursor: 'pointer', padding: '10px 20px' }}
      >
        &larr; Voltar para a lista
      </button>

      <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
        <img 
          src={country.flags.svg} 
          alt={country.name.common} 
          style={{ width: '100%', maxWidth: '400px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }} 
        />
        
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{country.name.common}</h1>
          <p><strong>Nome Oficial:</strong> {country.name.official}</p>
          <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
          <p><strong>Região:</strong> {country.region} ({country.subregion})</p>
          <p><strong>População:</strong> {country.population.toLocaleString()}</p>
          <p><strong>Área:</strong> {country.area.toLocaleString()} km²</p>
          
          <p><strong>Idiomas:</strong> {Object.values(country.languages || {}).join(', ')}</p>
          
          <p><strong>Moeda:</strong> {
            Object.values(country.currencies || {})
              .map(curr => `${curr.name} (${curr.symbol})`)
              .join(', ')
          }</p>
        </div>
      </div>
    </div>
  );
}

export default Detail;