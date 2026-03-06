
export interface IBGECity {
  id: number;
  nome: string;
}

export const fetchAllBrazilianCities = async (): Promise<string[]> => {
  try {
    const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/municipios?orderBy=nome');
    const data: IBGECity[] = await response.json();
    return data.map(city => city.nome);
  } catch (error) {
    console.error('Error fetching cities from IBGE:', error);
    return [];
  }
};
