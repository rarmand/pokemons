import { useState } from 'react';
import { Box, Button, CircularProgress, Container, Grid } from '@mui/material';

import Header from '../Header';
import PokemonCard from '../PokemonCard';
import TypeFilter from '../TypeFilter';
import PokemonDetailsModal from '../PokemonDetailsModal';

import { useData } from '../../utils/hooks';
import type { PokemonType } from '../../utils/types';
import { typeColors } from '../../styles/types';

const PokemonsDashboard = () => {
  const loadingInfoText = 'Loading...';
  const loadMoreInfoText = 'Load More';

  const offsetValue = 24;
  const [offset, setOffset] = useState(0);
  const { data: pokemons = [], isLoading, isFetching } = useData(24, offset);

  const [searchWord, setSearchWord] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonType | null>(
    null
  );
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const allPokemonTypes = Object.keys(typeColors).sort();

  // toggling type pills
  const handleTypeToggle = (type: string): void => {
    setSelectedTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  // filtering
  const filteredPokemons = pokemons.filter(pokemon => {
    const matchingPokemons = pokemon.name
      .toLowerCase()
      .includes(searchWord.toLowerCase());

    const matchingTypes =
      selectedTypes.length === 0 ||
      pokemon.types.some(t => selectedTypes.includes(t.type.name));

    return matchingPokemons && matchingTypes;
  });

  // loading
  if (isLoading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth='lg' sx={{ py: 3 }}>
      <Header searchWord={searchWord} onSearchWordChange={setSearchWord} />

      <TypeFilter
        types={allPokemonTypes}
        selectedTypes={selectedTypes}
        onTypeToggle={handleTypeToggle}
      />

      <Grid container spacing={3}>
        {(filteredPokemons as Array<PokemonType>).map(pokemon => (
          <Grid key={pokemon.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onClick={setSelectedPokemon}
            />
          </Grid>
        ))}
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <Button
          variant='contained'
          size='large'
          onClick={() => setOffset(prev => prev + offsetValue)}
          disabled={isFetching}
          sx={{
            bgcolor: 'primary.light',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
            '&:disabled': { bgcolor: 'primary.dark' },
            borderRadius: '8px',
            fontWeight: 'bold',
            mt: 4,
          }}
        >
          {isFetching ? loadingInfoText : loadMoreInfoText}
        </Button>
      </Box>

      {!!selectedPokemon && (
        <PokemonDetailsModal
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}
    </Container>
  );
};

export default PokemonsDashboard;
