export const ROWS_COUNT = 6;
export const SEATS_IN_ROW = 8;
export const TICKET_PRICE = 300;

const BASE_URL = "https://a050aecbad7a278d.mokky.dev/seats";

export async function getSeatsForSession(movieId, session) {
  const res = await fetch(`${BASE_URL}?movieId=${movieId}&session=${session}`);
  const data = await res.json();

  if (data.length > 0) {
    return data[0].seats;
  }

  const seats = [];

  for (let row = 1; row <= ROWS_COUNT; row++) {
    for (let number = 1; number <= SEATS_IN_ROW; number++) {
      seats.push({
        id: `${row}-${number}`,
        row,
        number,
        taken: Math.random() < 0.3,
      });
    }
  }

  const saveRes = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      movieId,
      session,
      seats,
    }),
  });

  const saved = await saveRes.json();

  return saved.seats;
}