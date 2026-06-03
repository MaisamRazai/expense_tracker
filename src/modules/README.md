# Modules

Each subfolder here is a **feature module** owned by a single team (see
[`.github/CODEOWNERS`](../../.github/CODEOWNERS)). A module is self-contained:
its components, data layer, state, and routes all live under its own folder.

## Boundary rules

- A module may import from `@shared/*` and `@config/*` only.
- A module **must not** import from another module's internals. If two modules
  need to share something, promote it to `@shared`.
- A module **must not** import from `@app/*` (the shell depends on modules, not
  the other way around).
- Everything a module exposes goes through its `index.ts` (its public API).

## Anatomy of a module

```
modules/<name>/
├── index.ts          # public API — exports an AppModule (+ a few shared types)
├── routes.tsx        # RouteObject[] contributed to the shell
├── pages/            # route entry points (own any module-level providers)
├── components/        # module-private UI
├── api/              # data layer (repositories, clients)
├── context/, hooks/  # module state
├── utils/, types.ts
└── README.md         # ownership + overview
```

## Adding a module

1. Create `modules/<name>/index.ts` exporting an `AppModule`
   (`id`, `routes`, `nav`) — see [`expenses/index.ts`](./expenses/index.ts).
2. Register it in [`registry.ts`](./registry.ts).

That's it — the shell derives routing and navigation from the registry. No
changes to the layout or router are needed.
