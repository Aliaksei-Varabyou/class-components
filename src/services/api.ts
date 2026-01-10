const API_BASE = 'https://stapi.co/api/v1/rest/character/search';

interface CharactersResponse {
  characters: [];
  sort: {};
  page: {};
}

export async function getAllCharacters(
  page: number = 0
): Promise<CharactersResponse | void> {
  try {
    const response: Response = await fetch(`${API_BASE}?pageNumber=${page}`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result: CharactersResponse = await response.json();
    return result;
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    console.log(message);
  }
}

export async function getCharacter(search: string): Promise<string | void> {
  try {
    const response: Response = await fetch(API_BASE, {
      method: 'POST',
      body: JSON.stringify({
        name: search,
        deceased: true,
        hologram: true,
        fictionalCharacter: true,
        mirror: true,
        alternateReality: true,
      }),
    });
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    return result;
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    console.log(message);
  }
}
