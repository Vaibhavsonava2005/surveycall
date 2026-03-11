// ─────────────────────────────────────────────
//  SurveyCall Pro — Backend Server
//  Requires: node server.js
//  Dependencies: express, twilio, cors, dotenv
// ─────────────────────────────────────────────

require('dotenv').config();
const express = require('express');
const twilio  = require('twilio');
const cors    = require('cors');
const path    = require('path');

const app  = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Twilio client (reads from .env file) ──
function getClient(req) {
  const sid    = req.body.accountSid    || process.env.TWILIO_ACCOUNT_SID;
  const secret = req.body.authToken     || process.env.TWILIO_AUTH_TOKEN;
  if (!sid || !secret) throw new Error('Missing Twilio credentials');
  return twilio(sid, secret);
}

// ── POST /api/call — place an instant call ──
app.post('/api/call', async (req, res) => {
  const { to, from, message } = req.body;
  if (!to || !from) return res.status(400).json({ error: 'to and from are required' });

  try {
    const client = getClient(req);

    // TwiML: speak a message when the recipient answers
    const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Joanna">${message || 'Hello, this is a research survey call. Thank you for participating.'}</Say>
  <Pause length="1"/>
  <Say voice="Polly.Joanna">Please stay on the line for your interviewer.</Say>
</Response>`;

    const call = await client.calls.create({
      to,
      from,
      twiml,
    });

    res.json({
      success: true,
      callSid: call.sid,
      status:  call.status,
      to:      call.to,
      from:    call.from,
    });

  } catch (err) {
    console.error('Call error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/call/status — check call status ──
app.post('/api/call/status', async (req, res) => {
  const { callSid } = req.body;
  if (!callSid) return res.status(400).json({ error: 'callSid required' });

  try {
    const client = getClient(req);
    const call   = await client.calls(callSid).fetch();
    res.json({
      status:   call.status,
      duration: call.duration,
      to:       call.to,
      from:     call.from,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/call/end — end an active call ──
app.post('/api/call/end', async (req, res) => {
  const { callSid } = req.body;
  if (!callSid) return res.status(400).json({ error: 'callSid required' });

  try {
    const client = getClient(req);
    await client.calls(callSid).update({ status: 'completed' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Health check ──
app.get('/api/health', (_, res) => res.json({ status: 'ok', time: new Date() }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`\n✅ SurveyCall Pro server running at http://localhost:${PORT}`);
  console.log(`   Open http://localhost:${PORT} in your browser\n`);
});
