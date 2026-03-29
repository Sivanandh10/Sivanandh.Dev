import { NextResponse } from 'next/server';
import { SignJWT } from 'jose';
import { cookies } from 'next/headers';

const SECRET_KEY = new TextEncoder().encode(process.env.JWT_SECRET || 'super-secret-fallback-key-for-local-dev-only');

// Very basic in-memory rate limiting for Edge/Node (In production, use Redis)
const rateLimit = new Map();

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || '127.0.0.1';
    const now = Date.now();
    const userData = rateLimit.get(ip) || { count: 0, lastReset: now };
    
    // Reset bucket every 1 minute
    if (now - userData.lastReset > 60000) {
      userData.count = 0;
      userData.lastReset = now;
    }
    
    userData.count++;
    rateLimit.set(ip, userData);
    
    // Block if more than 5 login attempts per minute
    if (userData.count > 5) {
      return NextResponse.json({ error: 'Too many login attempts. Please try again later.' }, { status: 429 });
    }

    const { email, password } = await req.json();
    
    // Use Environment Variables for secrets
    const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'sivanandhcc.contact@gmail.com';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Siva@2004.';

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Create Secure JWT
      const token = await new SignJWT({ role: 'admin', email })
        .setProtectedHeader({ alg: 'HS256' })
        .setIssuedAt()
        .setExpirationTime('2h') // Short lived token
        .sign(SECRET_KEY);

      // Set HTTP-Only Cookie
      cookies().set('admin_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7200, // 2 hours
        path: '/'
      });

      // Clear successful attempts
      rateLimit.delete(ip);

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}

export async function GET() {
  const token = cookies().get('admin_session')?.value;
  if (!token) return NextResponse.json({ authenticated: false });
  try {
    const { jwtVerify } = await import('jose');
    await jwtVerify(token, SECRET_KEY);
    return NextResponse.json({ authenticated: true });
  } catch {
    return NextResponse.json({ authenticated: false });
  }
}
