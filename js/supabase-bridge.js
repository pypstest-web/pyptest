/* PYPTEST - Fixed Supabase Upsert Bridge (js/supabase-bridge.js) */
(function () {
    const SB_HOST = "ivdocoxvlatzgufvlwua.supabase.co";
    const SB_URL = "https://" + SB_HOST + "/rest/v1/site_settings";
    const SB_KEY = "sb_publishable_E9X3rriKRv91bCKzgrvwFg_QElgBNqR";

    const origFetch = window.fetch;
    window.fetch = async function (input, init) {
        const url = (typeof input === "string") ? input : (input && input.url ? input.url : "");
        if (url.includes("/api/settings")) {
            const method = (init && init.method) ? init.method.toUpperCase() : "GET";
            const headers = {
                "apikey": SB_KEY,
                "Authorization": "Bearer " + SB_KEY,
                "Content-Type": "application/json"
            };

            if (method === "GET") {
                const res = await origFetch(SB_URL + "?id=eq.1&select=config", { headers });
                const rows = await res.json();
                const payload = (Array.isArray(rows) && rows[0] && rows[0].config) ? rows[0].config : { empty: true };
                return new Response(JSON.stringify(payload), {
                    status: 200,
                    headers: { "Content-Type": "application/json" }
                });
            }

            if (method === "POST") {
                const cfg = JSON.parse(init.body || "{}");
                headers["Prefer"] = "resolution=merge-duplicates,return=representation";
                const res = await origFetch(SB_URL + "?on_conflict=id", {
                    method: "POST",
                    headers,
                    body: JSON.stringify([{ id: 1, config: cfg }])
                });
                return new Response(JSON.stringify({ success: res.ok }), {
                    status: res.ok ? 200 : 500,
                    headers: { "Content-Type": "application/json" }
                });
            }
        }
        return origFetch.apply(this, arguments);
    };
})();
