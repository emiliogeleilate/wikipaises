import { useState, useEffect } from 'react';
import api from '../services/api';
import Card from '../components/Card';

function Home() {
  // Estados para gerenciar os dados
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Estados para Paginação [cite: 31]
  const [currentPage, setCurrentPage] = useState(1);
  const countriesPerPage = 12; // Quantidade de cards por página conforme layout

  useEffect(() => {
    // URL otimizada para evitar erro 400 e carregar apenas o necessário [cite: 24, 45]
    const url = '/all?fields=name,flags,capital,region,population,cca3';
    
    api.get(url)
      .then(response => {
        setCountries(response.data);
        setFilteredCountries(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao carregar países:", err);
        setLoading(false);
      });
  }, []);

  // Lógica de Paginação 
  const indexOfLastCountry = currentPage * countriesPerPage;
  const indexOfFirstCountry = indexOfLastCountry - countriesPerPage;
  const currentCountries = filteredCountries.slice(indexOfFirstCountry, indexOfLastCountry);
  const totalPages = Math.ceil(filteredCountries.length / countriesPerPage);

  // Função para filtrar por continente [cite: 24, 30]
  const filterByRegion = (region) => {
    setCurrentPage(1); // Sempre volta para a página 1 ao filtrar
    if (region === 'All') {
      setFilteredCountries(countries);
    } else {
      const filtered = countries.filter(c => c.region === region);
      setFilteredCountries(filtered);
    }
  };

  // Funções de navegação da página [cite: 31]
  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  if (loading) return <div style={{ padding: '40px' }}>Carregando Atlas...</div>;

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <header>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Explore the Atlas</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>
          A CURATED DIGITAL ARCHIVE OF SOVEREIGN NATIONS AND CULTURES [cite: 50]
        </p>
      </header>

      {/* Menu de Filtros por Continente [cite: 30, 48] */}
      <nav style={{ marginBottom: '30px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
        {['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'].map(region => (
          <button 
            key={region} 
            onClick={() => filterByRegion(region)}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              border: '1px solid #ddd',
              cursor: 'pointer',
              backgroundColor: '#007bff',
              color: 'white'
            }}
          >
            {region}
          </button>
        ))}
      </nav>

      {/* Grid de Cards dos Países  */}
      <main style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
        gap: '25px' 
      }}>
        {currentCountries.map(country => (
          <Card key={country.cca3} country={country} />
        ))}
      </main>

      {/* Controles de Paginação [cite: 31, 78, 79, 80] */}
      <footer style={{ 
        marginTop: '50px', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: '20px' 
      }}>
        <button 
          onClick={prevPage} 
          disabled={currentPage === 1}
          style={{ cursor: currentPage === 1 ? 'not-allowed' : 'pointer' }}
        >
          &larr; PREVIOUS
        </button>

        <span style={{ fontWeight: 'bold' }}>
          Page {currentPage} of {totalPages}
        </span>

        <button 
          onClick={nextPage} 
          disabled={currentPage === totalPages}
          style={{ cursor: currentPage === totalPages ? 'not-allowed' : 'pointer' }}
        >
          NEXT &rarr;
        </button>
      </footer>
    </div>
  );
}

export default Home;
