<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site content (brand, menu, prices, hours, testimonials, blends) lives in `src/data/*`; cart, menu filter, booking and assistant rules are pure functions in `src/lib/*` with tests in `src/test/`. Why: placeholder content and rules can be swapped for a backend without touching components.
- Colours come from the brand tokens in `src/styles.css` (olive, cream, caramel, espresso, sage, ivory, stone); never pure black or raw colour classes. Why: the brief forbids pure black and generic palettes.
- Hero layers nest pointer parallax (GSAP, outer) > scroll (GSAP) > entrance (CSS) > idle drift (CSS), one transform per element. Why: stacked transforms on one element override each other.
- Images are CDN asset pointers under `src/assets/**.asset.json`; below-the-fold images are lazy with width/height set.
