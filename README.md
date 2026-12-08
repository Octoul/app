# Octoul app

Web app for Octoul: one view per role (contractor, supervisor, client) and a public verifier that anyone can use without signing in.

Built with Next.js 16 on Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). The interface is in Spanish because its users are construction teams in Latin America.

## Routes

| Route | Who | What |
|---|---|---|
| `/` | Everyone | Entry point and role selection |
| `/contratista` | Contractor | Upload document set versions, submit milestones with evidence |
| `/interventoria` | Supervisor | Certify or reject milestones against the Published model version |
| `/cliente` | Client | Release payments of certified milestones |
| `/verificar/[projectId]` | Public | Drop a file, compute its SHA-256 in the browser and compare it with the record on Stellar |

Users sign in with passkeys (fingerprint or Face ID). They never see a wallet, a seed phrase or crypto, and a relayer pays every fee.

## Layout

```text
src/
├── app/
│   ├── (roles)/         # contratista, interventoria, cliente
│   └── verificar/       # public verifier
├── components/          # file-hash (verifier drop zone), role placeholder
└── lib/                 # hash, config; passkeys, relayer and contract bindings planned
```

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run preview    # build and run on the Workers runtime locally
```

The verifier never uploads files: hashing happens with the Web Crypto API on the user's device.

## Related repositories

- [`Octoul/contracts`](https://github.com/Octoul/contracts): Soroban milestones contract.

## License

[Apache-2.0](LICENSE)
