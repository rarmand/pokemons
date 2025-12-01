import { Card, CardContent, Box, Typography, Chip } from '@mui/material';
import type { PokemonType } from '../../utils/types';
import { typeColors } from '../../styles/types';

type PokemonCardPropsType = {
  pokemon: PokemonType;
  onClick: (pokemon: PokemonType) => void;
};

const PokemonCard = ({ pokemon, onClick }: PokemonCardPropsType) => {
  const { name, id, types, sprites } = pokemon;
  const primaryTypeColor = typeColors[types[0].type.name];
  const secondaryTypeColor = types[1]
    ? typeColors[types[1].type.name]
    : undefined;

  const backgroundTypeColor = secondaryTypeColor
    ? `linear-gradient(90deg, ${primaryTypeColor}, ${secondaryTypeColor})`
    : primaryTypeColor;

  return (
    <Card
      sx={{
        cursor: 'pointer',
        background: backgroundTypeColor,
        color: 'primary.contrastText',
        height: 240,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'scale(1.05)',
          boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
        },
      }}
      onClick={() => onClick(pokemon)}
    >
      <CardContent
        sx={{
          p: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {pokemon.sprites.front_default && (
          <img
            src={sprites.front_default}
            alt={name}
            style={{ width: 120, height: 120, objectFit: 'contain' }}
          />
        )}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Typography
            variant='h6'
            sx={{ fontWeight: 'bold', textTransform: 'capitalize' }}
          >
            {name}
          </Typography>
          <Typography>#{String(id).padStart(3, '0')}</Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 1 }}>
          {types.map((types, id) => (
            <Chip
              key={id}
              label={types.type.name}
              size='small'
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.3)',
                color: 'primary.contrastText',
                textTransform: 'capitalize',
                fontWeight: 'bold',
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default PokemonCard;
