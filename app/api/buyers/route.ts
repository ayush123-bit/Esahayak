// app/api/buyers/route.ts
import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getServerSupabase } from "../../../lib/supabaseServer";
import { createBuyerSchema } from "../../../lib/validators/buyer";
import { checkRateLimit } from "../../../lib/rateLimiter";

// GET /api/buyers - Fetch paginated buyers
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const page = Math.max(1, Number(url.searchParams.get("page") || "1"));
    const pageSize = Math.min(
      100,
      Number(url.searchParams.get("pageSize") || "10")
    );
    const q = url.searchParams.get("q") || undefined;
    const status = url.searchParams.get("status") || undefined;
    const sortBy = url.searchParams.get("sortBy") || "createdAt";
    const sortDir =
      (url.searchParams.get("sortDir") as "asc" | "desc") || "desc";

    const where: any = {};
    if (status) where.status = status;
    if (q) {
      where.OR = [
        { fullName: { contains: q, mode: "insensitive" } },
        { email: { contains: q, mode: "insensitive" } },
        { phone: { contains: q, mode: "insensitive" } },
        { notes: { contains: q, mode: "insensitive" } },
      ];
    }

    const [items, total] = await prisma.$transaction([
      prisma.buyer.findMany({
        where,
        orderBy: { [sortBy]: sortDir },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.buyer.count({ where }),
    ]);

    return NextResponse.json({ items, total, page, pageSize });
  } catch (err: any) {
    console.error("GET /api/buyers error:", err);
    return NextResponse.json(
      { error: "Failed to fetch buyers" },
      { status: 500 }
    );
  }
}

// POST /api/buyers - Create a new buyer
export async function POST(req: Request) {
  try {
    // ✅ Rate-limit by IP
    const ip =
      req.headers.get("x-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "unknown";
    const rl = checkRateLimit(ip);
    if (rl.limited) {
      return NextResponse.json(
        { error: "Rate limit exceeded" },
        { status: 429 }
      );
    }

    // ✅ Auth check
    const supabase = getServerSupabase();
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // ✅ Validate request body
    const body = await req.json();
    const parsed = createBuyerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.flatten() },
        { status: 400 }
      );
    }

    
    const created = await prisma.buyer.create({
      data: {
        ...parsed.data,
        ownerId: session.user.id,
      },
    });

    
    await prisma.buyerHistory.create({
      data: {
        buyerId: created.id,
        changedBy: session.user.id,
        diff: { created: true, data: parsed.data },
      },
    });

    return NextResponse.json(created);
  } catch (err: any) {
    console.error("POST /api/buyers error:", err);
    return NextResponse.json(
      { error: "Failed to create buyer" },
      { status: 500 }
    );
  }
}
