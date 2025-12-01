export type PokemonListType = {
  results: Array<{
    name: string;
    url: string;
  }>;
};

export type PokemonType = {
  id: number;
  name: string;
  types: Array<{
    type: {
      name: string;
    };
  }>;
  abilities: Array<{
    ability: {
      name: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  weight: number;
  height: number;
  sprites: {
    front_default: string;
  };
};
