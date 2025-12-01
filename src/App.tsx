import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PokemonsDashboard from './components/PokemonsDashboard';

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <PokemonsDashboard />
  </QueryClientProvider>
);

export default App;
