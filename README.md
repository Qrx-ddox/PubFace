# Qorex

Privately structured digital-asset infrastructure.

This repository is the **public platform profile**. It is an index of named systems, architecture maps, and operating boundaries. It is not an offer, not a solicitation, and not a dump of authorized materials.

Authorized access remains at [qorex.sh](https://qorex.sh).

## Systems

| ID | Function |
| --- | --- |
| **SIGN** | Custody / signing pipeline. Threshold signatures. No assembled key. |
| **EXEC** | Execution / routing. Simulate, then construct. Does not sign. |
| **CTRL** | Risk / control plane. Emergency may halt or reduce. It cannot add exposure. |
| **VAL** | Validator operations. Slashing check inside the signing boundary. |
| **ATTEST** | Compliance as protocol artifacts. Issued only under authorization. |

## Maps

Hand-authored plates (not illustrations):

- Request path (admit / simulate / sign / broadcast / record, with reject routes)
- Isolation map (ingress is not a path to SIGN)
- EIP-2535 diamond (namespaced storage, timelocked cut, emergency cannot add risk)
- Validator duty path
- 5×5 system matrix (who may call whom)

Open `/maps` in the running profile.

## Run

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # static export → out/
```

Routes: `/` `/infrastructure` `/architecture` `/maps` `/leadership` `/contact` `/legal`

## Correspondence

- Public: [info@qorex.sh](mailto:info@qorex.sh)
- Director / Co-Founder & CTO — Daniel Nielsen, [d@qorex.sh](mailto:d@qorex.sh), Chicago

## Boundary

Facility terms, client identities, classified parameters, and live NAV are not in this repository. Scale figures, if stated, are management-represented operating history — not a promise of principal, return, capacity, or future performance.
