import { NextRequest, NextResponse } from 'next/server';

// Utilitaire pour charger la clé secrète depuis les variables d'environnement



// Simuler une base de données en mémoire pour le statut des SBT (à remplacer par une vraie DB en prod)
const sbtStatus: Record<string, 'valid' | 'burned'> = {};

// Vérification cryptographique du QR code (exemple simplifié)
function verifySBT(qrData: string, secret: string): boolean {
  // Ici, on suppose que le QR code contient un hash HMAC du SBT ID avec la clé secrète
  // Format attendu : { id: string, hmac: string }
  try {
    const { id, hmac } = JSON.parse(qrData);
    const crypto = require('crypto');
    const expectedHmac = crypto.createHmac('sha256', secret).update(id).digest('hex');
    return hmac === expectedHmac;
  } catch {
    return false;
  }
}

  const SBT_SECRET_KEY: string | undefined = process.env.SBT_SECRET_KEY;
  if (!SBT_SECRET_KEY) {
    return NextResponse.json({ valid: false, error: 'SBT_SECRET_KEY is not set in environment variables' }, { status: 500 });
  }

  const { qrData } = await req.json();
  if (!qrData) {
    return NextResponse.json({ valid: false, error: 'QR data missing' }, { status: 400 });
  }

  let id: string;
  try {
    ({ id } = JSON.parse(qrData));
  } catch {
    return NextResponse.json({ valid: false, error: 'Invalid QR data format' }, { status: 400 });
  }

  if (!verifySBT(qrData, SBT_SECRET_KEY)) {
    return NextResponse.json({ valid: false, error: 'Invalid SBT' }, { status: 401 });
  }

  if (sbtStatus[id] === 'burned') {
    return NextResponse.json({ valid: false, burned: true, error: 'SBT already burned' }, { status: 403 });
  }

  sbtStatus[id] = 'valid';
  return NextResponse.json({ valid: true, burned: false, id });
}

  const SBT_SECRET_KEY: string | undefined = process.env.SBT_SECRET_KEY;
  if (!SBT_SECRET_KEY) {
    return NextResponse.json({ success: false, error: 'SBT_SECRET_KEY is not set in environment variables' }, { status: 500 });
  }

  const { qrData } = await req.json();
  if (!qrData) {
    return NextResponse.json({ success: false, error: 'QR data missing' }, { status: 400 });
  }

  let id: string;
  try {
    ({ id } = JSON.parse(qrData));
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid QR data format' }, { status: 400 });
  }

  if (!verifySBT(qrData, SBT_SECRET_KEY)) {
    return NextResponse.json({ success: false, error: 'Invalid SBT' }, { status: 401 });
  }

  if (sbtStatus[id] === 'burned') {
    return NextResponse.json({ success: false, error: 'SBT already burned' }, { status: 403 });
  }

  sbtStatus[id] = 'burned';
  return NextResponse.json({ success: true, burned: true, id });
}
