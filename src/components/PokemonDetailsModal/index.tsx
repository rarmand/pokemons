import { Modal, Box, Typography, Grid, Chip, IconButton } from '@mui/material';
import type { PokemonType } from '../../utils/types';
import CloseIcon from '@mui/icons-material/Close';

type PokemonDetailsModalType = {
  pokemon: PokemonType;
  onClose: () => void;
};

const PokemonDetailsModal = ({ pokemon, onClose }: PokemonDetailsModalType) => {
  if (!pokemon) return null;

  const statisticsTitle = 'Statistics:';
  const abilitiesTitle = 'Abilities:';
  const dimensionsTitle = 'Dimensions';
  const weightTitle = 'Weight:';
  const heightTitle = 'Height:';

  return (
    <Modal open aria-labelledby='pokemon-details-modal' onClose={onClose}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          maxWidth: 600,
          maxHeight: '90vh',
          bgcolor: 'primary.contrastText',
          boxShadow: 24,
          p: 4,
          borderRadius: 2,
          overflow: 'auto',
        }}
      >
        <IconButton
          onClick={onClose}
          aria-label='Close modal'
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
          }}
        >
          <CloseIcon />
        </IconButton>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <Typography
            variant='h4'
            sx={{
              textTransform: 'capitalize',
              fontWeight: 'bold',
              color: 'primary.main',
            }}
          >
            {pokemon.name}
          </Typography>
        </Box>

        {pokemon.sprites.front_default && (
          <Box sx={{ mb: 2 }}>
            <img
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
              style={{ width: 150, height: 150 }}
            />
          </Box>
        )}

        <Grid container spacing={2} direction='column'>
          <Grid container spacing={2} direction='row'>
            <Grid>
              <Typography variant='h6' sx={{ fontWeight: 'bold' }}>
                {dimensionsTitle}
              </Typography>
              <Typography sx={{ mt: 1 }}>
                {heightTitle} {(pokemon.height / 10).toFixed(1)} m
              </Typography>
              <Typography>
                {weightTitle} {(pokemon.weight / 10).toFixed(1)} kg
              </Typography>
            </Grid>

            <Grid>
              <Typography variant='h6' sx={{ fontWeight: 'bold' }}>
                {statisticsTitle}
              </Typography>
              
              {pokemon.stats.map(stat => (
                <Typography
                  sx={{ textTransform: 'capitalize' }}
                  key={stat.stat.name}
                >
                  {stat.stat.name}: {stat.base_stat}
                </Typography>
              ))}
            </Grid>
          </Grid>

          <Grid>
            <Typography variant='h6' sx={{ fontWeight: 'bold' }}>
              {abilitiesTitle}
            </Typography>

            {pokemon.abilities.map(ability => (
              <Chip
                key={ability.ability.name}
                label={ability.ability.name}
                sx={{ m: 0.5, textTransform: 'capitalize' }}
              />
            ))}
          </Grid>
        </Grid>
      </Box>
    </Modal>
  );
};

export default PokemonDetailsModal;
