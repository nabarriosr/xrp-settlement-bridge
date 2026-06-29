# XRP Settlement Bridge

Puente de liquidación XRP para pagos transfronterizos — patrón del piloto Datatools en AWS. Backend Node que expone cotización y registro de intents de pago (sin custodiar llaves en prod; acá mock).

## Stack

Node.js · Express · XRPL (testnet) · AWS-ready

## Uso

```bash
npm install
npm run dev
```

`POST /payments/quote` — estima fee y tiempo  
`POST /payments/submit` — registra intent (mock ledger local)

## Industria

Fintech / remesas. USP: integración XRPL sin reemplazar el core bancario — capa de settlement rápido para montos pequeños.

---

Nestor Barrios
