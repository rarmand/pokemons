import { AppBar, Toolbar, Box, Typography, TextField } from '@mui/material';
import PokeballLogo from './../../assets/poke-ball.png';
import SearchIcon from '@mui/icons-material/Search';

type HeaderPropsType = {
  searchWord: string;
  onSearchWordChange: (word: string) => void;
};

const Header = ({ searchWord, onSearchWordChange }: HeaderPropsType) => {
  const title = 'Pokémon Explorer';
  const searchPlaceholder = 'Search Pokémon...';

  return (
    <AppBar
      elevation={0}
      position='static'
      color='primary'
      sx={{ display: 'flex', alignItems: 'center', m: 6, boxShadow: 'none' }}
    >
      <Toolbar>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            rowGap: 4,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <img
              src={PokeballLogo}
              alt='Pokeball'
              style={{ width: 40, height: 40, marginRight: 32 }}
            />
            <Typography
              variant='h2'
              sx={{
                fontWeight: 'bold',
                flexGrow: 1,
              }}
            >
              {title}
            </Typography>
          </Box>

          <TextField
            placeholder={searchPlaceholder}
            value={searchWord}
            onChange={e => onSearchWordChange(e.target.value)}
            InputProps={{
              startAdornment: (
                <SearchIcon sx={{ mr: 1, color: 'primary.light' }} />
              ),
            }}
            size='medium'
            sx={{
              backgroundColor: 'primary.dark',
              input: {
                color: 'primary.light',
              },
              borderRadius: 8,
              width: 320,
            }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
