async function fetchData() {
  // Simulate an error during data fetching
  if (Math.random() > 0.5) {
    throw new Error('Failed to fetch data from the server!');
  }
  return { message: 'Data fetched successfully!' };
}

export default async function DataFetcher() {
  const data = await fetchData();
  return (
    <div>
      <h2>Server Data:</h2>
      <p>{data.message}</p>
    </div>
  );
}