import { useQuery } from '@tanstack/react-query';
import { fetchData } from './api';
import type { PokemonType } from './types';

export const useData = (limit: number = 24, offset: number = 0) => {
  return useQuery<PokemonType[], Error>({
    queryKey: ['pokemons', limit, offset],
    queryFn: () => fetchData(limit, offset),
    staleTime: Infinity,
  });
};
