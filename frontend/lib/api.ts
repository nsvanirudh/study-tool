export const API_URL = 'http://localhost:8000';

export async function fetchGraph() {
    const res = await fetch(`${API_URL}/graph`);
    if (!res.ok) throw new Error('Failed to fetch graph');
    return res.json();
}
