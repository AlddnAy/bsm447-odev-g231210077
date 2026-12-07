
const API_URL =
  'https://api.nobelprize.org/2.1/laureates?limit=30&nobelPrizeCategory=phy';

export async function getNobelLaureates() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('API bağlantısı başarısız.');
  }

  const data = await response.json();

  return data.laureates;
}
