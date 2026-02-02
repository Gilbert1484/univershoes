const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Logging pour diagnostic
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  // log body for POST/PUT for debugging
  if (['POST','PUT','PATCH'].includes(req.method)) {
    // body-parser may not have run yet for some middleware orders; safe to attempt
    console.log('  body:', req.body);
  }
  next();
});

// Assurer la prise en charge des préflight OPTIONS pour nos routes API
app.options('/api/*', cors());
// Répondre aux OPTIONS pour toutes les routes (préflight global)
app.options('*', cors());

// Ajouter des en-têtes CORS explicites pour plus de robustesse
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  // Si c'est une requête OPTIONS, répondre tout de suite
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// servir les fichiers statiques (index.html, checkout.html, img/ ...)
app.use(express.static(path.join(__dirname)));

// stockage en mémoire (simulation)
const payments = new Map();

function genId(){ return crypto.randomBytes(8).toString('hex') }

// Crée un paiement simulé
app.post('/api/create-payment', (req,res)=>{
  const {provider, phone, amount, cart} = req.body || {};
  if(!provider || !phone || !amount) return res.status(400).json({error:'provider, phone et amount requis'});

  const id = genId();
  const payment = {id, provider, phone, amount, cart, status:'pending', created:Date.now()};
  payments.set(id, payment);

  // Pour simuler une expérience utilisateur, on renvoie une URL de paiement simulée
  const paymentUrl = `/mock-pay.html?paymentId=${id}&provider=${encodeURIComponent(provider)}`;

  res.json({paymentId:id, paymentUrl, instruction:`Suivez l'étape affichée dans la page de paiement (${provider}).`});
});

// Vérifier le statut d'un paiement
app.get('/api/verify/:id', (req,res)=>{
  const id = req.params.id;
  const p = payments.get(id);
  if(!p) return res.status(404).json({error:'payment not found'});
  res.json({paymentId:id, status:p.status});
});

// Endpoint webhook simulé : permet de marquer le paiement comme réussi ou échoué
app.post('/api/webhook', (req,res)=>{
  const {paymentId, status} = req.body || {};
  if(!paymentId || !status) return res.status(400).json({error:'paymentId et status requis'});
  const p = payments.get(paymentId);
  if(!p) return res.status(404).json({error:'payment not found'});
  p.status = status;
  payments.set(paymentId,p);
  return res.json({ok:true});
});

// Page mock pour simuler l'app de paiement (confirm/decline)
app.get('/mock-pay.html', (req,res)=>{
  const paymentId = req.query.paymentId;
  const provider = req.query.provider || 'provider';
  if(!paymentId) return res.status(400).send('paymentId manquant');
  res.send(`<!doctype html><html><head><meta charset="utf-8"><title>Simulateur de paiement</title></head><body style="font-family:Arial;padding:20px;"><h2>Simulateur ${provider}</h2><p>ID de paiement : ${paymentId}</p><p>Cliquez sur <strong>Confirmer</strong> pour simuler un paiement réussi.</p><button onclick="fetch('/api/webhook', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentId:'${paymentId}',status:'success'})}).then(()=>{alert('Paiement marqué comme\nsuccess');window.close();})">Confirmer (success)</button> <button onclick="fetch('/api/webhook', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({paymentId:'${paymentId}',status:'failed'})}).then(()=>{alert('Paiement marqué comme\nfailed');window.close();})">Décliner (failed)</button></body></html>`);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`Serveur de test démarré sur http://localhost:${PORT}`));
