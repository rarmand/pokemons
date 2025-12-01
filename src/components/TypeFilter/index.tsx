import { Box, Chip } from '@mui/material';
import { typeColors } from '../../styles/types';

type TypeFilterPropsType = {
  types: string[];
  selectedTypes: string[];
  onTypeToggle: (type: string) => void;
};

const TypeFilter = ({
  types,
  selectedTypes,
  onTypeToggle,
}: TypeFilterPropsType) => {
  if (types.length === 0) return null;

  return (
    <Box sx={{ m: 6 }}>
      <Box
        sx={{
          display: 'flex',
          columnGap: 1,
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {types.map(type => (
          <Chip
            key={type}
            label={type}
            onClick={() => onTypeToggle(type)}
            sx={{
              bgcolor: typeColors[type],
              color: 'primary.contrastText',
              mb: 1,
              fontWeight: 'bold',
              border: selectedTypes.includes(type) ? '2px solid white' : 'none',
              borderRadius: 8,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textTransform: 'capitalize',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default TypeFilter;
