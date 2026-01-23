import type { Character } from '../types';

const API_BASE = 'https://api.disneyapi.dev/character';

interface CharactersResponse {
  data: Character[];
  info: {};
}

export async function getAllCharacters(
  page: number = 1
): Promise<Character[] | void> {
  try {
    const response: Response = await fetch(
      `${API_BASE}?page=${page}&pageSize=50`
    );
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result: CharactersResponse = await response.json();
    return result.data;
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    console.log(message);
  }
}

export async function getCharacter(
  search: string
): Promise<Character[] | void> {
  try {
    const response: Response = await fetch(`${API_BASE}?name=${search}`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result: CharactersResponse = await response.json();
    return result.data;
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : String(e);
    console.log(message);
  }
}
