

// app/api/users/route.js (example API route)
import db from '../../db.js'; // Adjust path

export async function GET() {
    try {
        const users = await db('users').select('*');
        return users;
    } catch (error) {
        console.error('Error fetching users:', error);
        return new Response(JSON.stringify({ error: 'Failed to fetch users' }), { status: 500 });
    }
}