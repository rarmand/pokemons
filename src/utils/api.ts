import type { PokemonListType, PokemonType } from './types';

const API_URL = 'https://pokeapi.co/api/v2';

export const fetchData = async (
  limit: number = 24,
  offset: number = 0
): Promise<PokemonType[]> => {
  const response = await fetch(
    `${API_URL}/pokemon?limit=${limit}&offset=${offset}`
  );

  const data: PokemonListType = await response.json();

  const dataDetails = await Promise.all(
    data.results.map(async element => {
      const detailResponse = await fetch(element.url);
      return await detailResponse.json();
    })
  );

  return dataDetails;
};
