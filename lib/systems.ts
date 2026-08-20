export type System = {
  id: string;
  name: string;
  fn: string;
  does: string[];
  doesNot: string[];
  requires: string[];
};

export const SYSTEMS: System[] = [
  {
    id: "SIGN",
    name: "Signing / custody pipeline",
    fn: "Admit a request, evaluate policy as a cryptographic condition, produce a threshold signature, emit on an isolated broadcast path. The assembled private key does not exist at any point in the lifecycle.",
    does: [
      "Hold key material as shards. No single party — including any Qorex principal — can produce a valid signature or reconstruct a private key.",
      "Evaluate authorization before signing. Application-layer admin override is not a path.",
      "Sign ECDSA (secp256k1) and EdDSA (ed25519) as required by the target chain. Output is indistinguishable from a single-party signature on-chain.",
      "Refuse to sign if policy or slashing-protection checks fail.",
    ],
    doesNot: [
      "Export assembled key material.",
      "Publish threshold parameters, hardware vendor/model, or node geography on this profile.",
      "Treat a software flag as sufficient authorization.",
    ],
    requires: [
      "Ceremony-generated shards sealed to hardware. Ceremony and recovery are separate protocols.",
      "Isolated ingress, policy, and signing segments. Signing hosts are not reachable from public ingress.",
      "Authorized operators. Parameter examination only under authorization.",
    ],
  },
  {
    id: "EXEC",
    name: "Execution / routing",
    fn: "Construct, simulate, and route state-changing transactions across supported networks. Signing authority is a different system (SIGN). EXEC does not hold keys.",
    does: [
      "Pre-execution simulation against forked state: gas, state delta, balance delta. Non-viable paths do not broadcast.",
      "Keep execution construction isolated from the authority to sign.",
      "Provide chain-specific adapters (EVM, zkEVM, Solana) behind a single intent interface. The operator specifies intent; the protocol layer selects format and scheme.",
      "Record post-settlement quality. Measurement is an engineering output, not a marketed return.",
    ],
    doesNot: [
      "Guarantee inclusion, ordering, or venue outcome.",
      "Name or sell a strategy. No productized MEV, sandwich, or JIT offering is described here.",
      "Publish relay topology or private order-flow configuration.",
    ],
    requires: [
      "Live or forked state for simulation.",
      "Admission from CTRL before a constructed execution may be signed.",
      "Chain-specific transaction format support in the adapter layer.",
    ],
  },
  {
    id: "CTRL",
    name: "Risk / control plane",
    fn: "Role-separated authority over admission, freeze, reduction, revoke, and upgrade. The emergency path can halt or reduce exposure. It cannot add it.",
    does: [
      "Separate roles: day-to-day operation, compliance review, emergency, treasury, and upgrade authority are distinct capabilities.",
      "Enforce function-level guards and double-init protection on modular contracts.",
      "Timelock upgrade of the on-chain surface (EIP-2535 diamondCut). Storage is namespaced (EIP-7201) so upgrades do not collide.",
      "Refuse exposure origination from view-only or legal-review roles.",
    ],
    doesNot: [
      "Replace a counterparty's own risk process.",
      "Auto-expand limits or silently reopen a frozen path.",
      "Allow the emergency path to open or increase risk.",
    ],
    requires: [
      "Defined role assignments and a recorded change log.",
      "On-chain introspection (DiamondLoupe) for upgrade history.",
      "Independent verification before upgrade execution.",
    ],
  },
  {
    id: "VAL",
    name: "Validator operations",
    fn: "Operate proof-of-stake validators: attest, propose, protect against slashing, fail over. Validator keys use the same isolated signing boundary as custody. They are available for duty; they are not assembled on a networked host.",
    does: [
      "Check a local slashing database before attestation or proposal. Double-vote and surround-vote are refused at the signing boundary, including if orchestration is compromised.",
      "Monitor attestation inclusion, proposal duty, sync-committee participation, peer connectivity, and slashing proximity.",
      "Run client-diverse consensus and execution clients. Single-client dependency is an operating defect, not a default.",
      "Fail over without exporting keys.",
    ],
    doesNot: [
      "Guarantee rewards, inclusion payments, or uptime as a contractual yield.",
      "Place assembled validator keys on a network-connected host.",
      "Treat managed cloud RPC as the validator hot path.",
    ],
    requires: [
      "Isolated signing hardware and duty clocks.",
      "Runbooks for client upgrades and hard forks, written before the event.",
      "Alerting wired to de-risk triggers, not only to a mailbox.",
    ],
  },
  {
    id: "ATTEST",
    name: "Compliance attestation",
    fn: "Make authorization, threshold, and operational history examinable. Compliance is a property of the protocol, not a policy document attached after the fact.",
    does: [
      "Evaluate policy as a cryptographic condition (threshold, role, typed authorization).",
      "Produce session logs, hardware attestations, and ceremony records suitable for examination.",
      "Use EIP-712 typed structured data where off-chain authorization is required.",
      "Release examination materials only under authorization.",
    ],
    doesNot: [
      "Constitute a regulatory filing, a license, or legal advice.",
      "Publish classified parameters (threshold t-of-n, hardware model, node locations).",
      "Substitute narrative for artifacts.",
    ],
    requires: [
      "An authorized request. qorex.sh is not a public document store.",
      "Retention of ceremony and signing audit trails in tamper-evident storage.",
      "Independent counsel and examiners on the requesting side.",
    ],
  },
];

export const STANDARDS: { key: string; value: string }[] = [
  {
    key: "EIP-2535",
    value:
      "Diamond multi-facet proxy. Canonical entry point, facet registry, diamondCut add/replace/remove, DiamondLoupe introspection. Upgrade without address migration or state loss.",
  },
  {
    key: "EIP-7201",
    value:
      "Namespaced storage layout. Prevents slot collision across facets and child diamonds under continuous upgrade.",
  },
  {
    key: "EIP-4337",
    value:
      "Account abstraction where the network supports it natively (zkEVM paths): UserOperation validation, paymaster sponsorship, custom validation logic. Capability, not a product.",
  },
  {
    key: "EIP-712",
    value:
      "Typed structured-data signing for off-chain authorization and transaction scripts. Used by ATTEST and SIGN; not a substitute for on-chain policy.",
  },
  {
    key: "zkEVM",
    value:
      "zkEVM-native contract development and canonical-bridge settlement monitoring. Gas and bytecode work is an implementation fact, not a performance promise.",
  },
  {
    key: "Foundry",
    value:
      "Fuzz and invariant tests as a merge gate. Static analysis and forked-state simulation sit on the same path. A contract that has not passed the battery is not merged.",
  },
  {
    key: "Client diversity",
    value:
      "Consensus and execution client diversity on VAL. A single-client fleet is treated as correlated failure, not an optimization.",
  },
  {
    key: "CREATE2",
    value:
      "Deterministic deployment addressing for counterfactual contracts and factory patterns where the architecture requires it.",
  },
];
