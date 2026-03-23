"use client";
import { useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";

export default function Home() {
  const [qrData, setQrData] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const [burned, setBurned] = useState(false);
  const [loading, setLoading] = useState(false);


  const handleScan = (codes: any[]) => {
    if (codes && codes.length > 0) {
      const data = codes[0]?.rawValue;
      if (data && data !== qrData) {
        setQrData(data);
        setResult(null);
        setBurned(false);
        verifySBT(data);
      }
    }
  };

  const handleError = (err: any) => {
    setResult({ error: "Erreur de scan QR" });
  };

  async function verifySBT(data: string) {
    setLoading(true);
    try {
      const res = await fetch("/api/sbt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qrData: data }),
      });
      const json = await res.json();
      setResult(json);
    } catch (e) {
      setResult({ error: "Erreur de vérification" });
    } finally {
      setLoading(false);
    }
  }

  async function burnSBT() {
    if (!qrData) return;
    setLoading(true);
    try {
      const res = await fetch("/api/sbt", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qrData }),
      });
      const json = await res.json();
      setResult(json);
      if (json.success && json.burned) setBurned(true);
    } catch (e) {
      setResult({ error: "Erreur lors du burn" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Vérification SBT par QR Code</h1>
      <div className="w-full max-w-xs mb-4">
        <Scanner
          onScan={handleScan}
          onError={handleError}
          styles={{ container: { width: "100%" } }}
        />
      </div>
      {loading && <p>Chargement…</p>}
      {result && (
        <div className="mt-4 p-4 rounded bg-white shadow w-full max-w-xs">
          {result.valid && !burned && (
            <>
              <p className="text-green-600 font-semibold">SBT valide !</p>
              <button
                className="mt-2 px-4 py-2 bg-red-600 text-white rounded"
                onClick={burnSBT}
                disabled={loading}
              >
                Brûler ce SBT
              </button>
            </>
          )}
          {result.burned && (
            <p className="text-orange-600 font-semibold">SBT déjà brûlé</p>
          )}
          {result.valid === false && !result.burned && (
            <p className="text-red-600 font-semibold">SBT invalide</p>
          )}
          {result.error && (
            <p className="text-gray-700">{result.error}</p>
          )}
        </div>
      )}
    </main>
  );
}
