export async function firestoreRequest(errorMessage, operation) {
  try {
    return await operation();
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`${errorMessage}: ${detail}`);
  }
}

export function sortById(records) {
  return records.sort((a, b) =>
    String(a.id).localeCompare(String(b.id), undefined, { numeric: true }),
  );
}