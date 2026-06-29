import express from 'express';
import { randomUUID } from 'node:crypto';

const app = express();
app.use(express.json());
const ledger = [];

app.post('/payments/quote', (req, res) => {
  const amount = Number(req.body.amount_usd ?? 0);
  res.json({
    amount_usd: amount,
    xrp_estimate: (amount * 0.52).toFixed(4),
    fee_drops: 12,
    eta_seconds: 4,
    network: 'testnet',
  });
});

app.post('/payments/submit', (req, res) => {
  const intent = {
    id: randomUUID(),
    beneficiary: req.body.beneficiary,
    amount_usd: req.body.amount_usd,
    status: 'pending',
    created_at: new Date().toISOString(),
  };
  ledger.push(intent);
  res.status(201).json(intent);
});

app.get('/payments', (_req, res) => res.json(ledger.slice(-20)));

app.listen(4600, () => console.log('xrp-settlement-bridge :4600'));
