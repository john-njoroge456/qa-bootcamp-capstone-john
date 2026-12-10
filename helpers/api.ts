import { APIRequestContext, expect } from '@playwright/test';

export const API = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

// Collects every item from a paged API list, from page 1 to last_page
export async function getAllPages(request: APIRequestContext, path: string): Promise<any[]> {
  const items: any[] = [];
  let pageNumber = 1;
  let lastPage = 1;

  while (pageNumber <= lastPage) {
    const response = await request.get(`${API}${path}`, { params: { page: pageNumber } });
    expect(response.status()).toBe(200);
    const body = await response.json();

    for (const item of body.data) {
      items.push(item);
    }

    lastPage = body.last_page;
    pageNumber = pageNumber + 1;
  }

  return items;
}