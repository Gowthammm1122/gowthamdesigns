import { revalidateTag } from 'next/cache';
import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

export async function POST(req: NextRequest) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;

    if (!secret) {
      return NextResponse.json(
        { message: 'Missing SANITY_REVALIDATE_SECRET environment variable.' },
        { status: 500 },
      );
    }

    const { isValidSignature, body } = await parseBody<{ _type?: string }>(
      req,
      secret,
    );

    if (!isValidSignature) {
      return NextResponse.json(
        { message: 'Invalid Sanity webhook signature.' },
        { status: 401 },
      );
    }

    if (!body?._type || body._type === 'work') {
      revalidateTag('works', 'max');
    }

    return NextResponse.json({
      revalidated: true,
      type: body?._type ?? 'all',
    });
  } catch (err) {
    console.error('[Sanity Revalidate] Error:', err);
    return NextResponse.json(
      { message: 'Failed to revalidate Sanity cache.' },
      { status: 500 },
    );
  }
}
