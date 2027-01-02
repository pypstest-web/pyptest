/* PYPTEST - Cloudflare D1 Database Backend API (functions/api/settings.js) */

export async function onRequestGet(context) {
    try {
        const { env } = context;
        if (!env.DB) {
            return new Response(JSON.stringify({ error: "D1 Database binding 'DB' not found" }), {
                status: 500,
                headers: { "Content-Type": "application/json" }
            });
        }

        const row = await env.DB.prepare("SELECT config_json FROM site_settings WHERE id = 1").first();

        if (!row || !row.config_json) {
            return new Response(JSON.stringify({ empty: true }), {
                status: 200,
                headers: {
                    "Content-Type": "application/json",
                    "Cache-Control": "no-store"
                }
            });
        }

        return new Response(row.config_json, {
            status: 200,
            headers: {
                "Content-Type": "application/json",
                "Cache-Control": "no-store"
            }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}

export async function onRequestPost(context) {
    try {
        const { request, env } = context;
        if (!env.DB) {
            return new Response(JSON.stringify({ error: "D1 Database binding 'DB' not found" }), {
                status: 500,
                headers: { "Content-Type": "application/json" }
            });
        }

        const bodyText = await request.text();
        JSON.parse(bodyText); // Validate JSON format

        await env.DB.prepare(
            "INSERT INTO site_settings (id, config_json) VALUES (1, ?) ON CONFLICT(id) DO UPDATE SET config_json = excluded.config_json"
        ).bind(bodyText).run();

        return new Response(JSON.stringify({ success: true, message: "Saved to Cloudflare D1 Database!" }), {
            status: 200,
            headers: { "Content-Type": "application/json" }
        });
    } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
}
