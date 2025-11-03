import { notion } from "@/lib/notion";
import { NextResponse } from "next/server";


export async function GET() {
    const response = await notion.dataSources.query({
        data_source_id: "29e4ad77-d3a9-8024-b003-000b47a5797a",
    });

    return NextResponse.json(response);
}
