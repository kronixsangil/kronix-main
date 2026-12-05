"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, ArrowRight, Check, Copy, Monitor, Smartphone } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { useState, useSyncExternalStore } from "react";

type Device = "android" | "ios" | "desktop";
type AppLinks = Record<Device, string | null>;

const downloadUrl = "https://kronix.co/descargar";
const apps: { id: string; name: string; audience: string; description: string; links: AppLinks }[] = [
  {
    id: "customer",
    name: "KroniX",
    audience: "Clientes",
    description: "Pide servicios, entregas y productos de establecimientos de tu ciudad.",
    links: { android: null, ios: null, desktop: "https://buyer.kronix.co" },
  },
  {
    id: "workers",
    name: "KroniX Pro",
    audience: "Trabajadores",
    description: "Gestiona tu perfil y encuentra oportunidades para prestar tus servicios.",
    links: { android: null, ios: null, desktop: null },
  },
  {
    id: "stores",
    name: "Tiendas KroniX",
    audience: "Establecimientos",
    description: "Administra tu negocio y atiende pedidos desde el ecosistema KroniX.",
    links: { android: null, ios: null, desktop: null },
  },
  {
    id: "ruta",
    name: "Ruta KroniX",
    audience: "Viajes compartidos",
    description: "Publica recorridos, consulta viajes y solicita puestos disponibles.",
    links: { android: null, ios: "https://apps.apple.com/co/app/ruta-kronix/id6831235789", desktop: null },
  },
  {
    id: "carga",
    name: "Carga KroniX",
    audience: "Operación logística",
    description: "Herramientas para coordinar y hacer seguimiento a la operación de carga.",
    links: { android: null, ios: null, desktop: null },
  },
];

const deviceLabels: Record<Device, string> = { android: "Google Play", ios: "App Store", desktop: "Web" };

function detectDevice(): Device {
  const agent = navigator.userAgent;
  if (/android/i.test(agent)) return "android";
  if (/iPad|iPhone|iPod/i.test(agent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  return "desktop";
}

function subscribeToLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

function selectedAppId() {
  return new URLSearchParams(window.location.search).get("app") ?? "customer";
}

function subscribeToDevice() {
  return () => {};
}

function serverDevice(): Device {
  return "desktop";
}

function appCardUrl(id: string) {
  return `${downloadUrl}?app=${encodeURIComponent(id)}`;
}

export default function DownloadChooser() {
  const device = useSyncExternalStore(subscribeToDevice, detectDevice, serverDevice);
  const appId = useSyncExternalStore(subscribeToLocation, selectedAppId, () => "customer");
  const [copiedAppId, setCopiedAppId] = useState<string | null>(null);
  const selectedApp = apps.find((app) => app.id === appId) ?? apps[0];
  const target = selectedApp.links[device];

  async function copyLink(url: string, appId: string, appName: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedAppId(appId);
      window.setTimeout(() => setCopiedAppId(null), 2200);
    } catch {
      window.location.assign(`mailto:?subject=${encodeURIComponent(`Descarga ${appName}`)}&body=${encodeURIComponent(url)}`);
    }
  }

  return (
    <main className="download-page">
      <div className="download-wrap">
        <Link className="download-back" href="/"><ArrowLeft size={17} /> Volver a KroniX</Link>
        <section className="download-heading">
          <Link href="/" aria-label="KroniX, inicio">
            <Image src="/branding/kronix/header-logo.png" alt="KroniX" width={682} height={250} className="download-logo" priority />
          </Link>
          <span className="download-kicker"><ArrowDownToLine size={15} /> CENTRO DE APLICACIONES</span>
          <h1>Todas las apps KroniX.<br /><em>Un solo lugar.</em></h1>
          <p>Escanea el QR de una aplicación o abre su enlace. Te mostramos la opción adecuada para tu dispositivo.</p>
        </section>

        <section className="selected-app" aria-live="polite">
          <div>
            <span className="selected-eyebrow">{device === "desktop" ? "ESTÁS EN UN COMPUTADOR" : `OPCIÓN PARA ${device === "ios" ? "IPHONE" : "ANDROID"}`}</span>
            <h2>{selectedApp.name} <small>{selectedApp.audience}</small></h2>
            <p>{target ? `Continúa en ${deviceLabels[device]}.` : `El enlace de ${deviceLabels[device]} para esta app se agregará cuando esté disponible.`}</p>
          </div>
          {target ? (
            <a className="download-primary" href={target}>
              {device === "desktop" ? "Abrir versión web" : `Abrir ${deviceLabels[device]}`}
              <ArrowRight size={19} />
            </a>
          ) : (
            <span className="download-primary is-unavailable" aria-disabled="true">Enlace próximamente</span>
          )}
        </section>

        <section className="app-catalog" aria-label="Aplicaciones KroniX">
          {apps.map((app) => {
            const qrUrl = appCardUrl(app.id);
            return (
              <article className={`app-card${selectedApp.id === app.id ? " is-current" : ""}`} key={app.id}>
                <div className="app-card-copy">
                  <span className="app-audience">{app.audience}</span>
                  <h2>{app.name}</h2>
                  <p>{app.description}</p>
                  <div className="app-links">
                    {(["android", "ios", "desktop"] as Device[]).map((platform) => {
                      const url = app.links[platform];
                      const label = platform === "desktop" ? "Web" : deviceLabels[platform];
                      return url ? (
                        <a className="app-link" href={url} key={platform}>{label} <ArrowRight size={14} /></a>
                      ) : (
                        <span className="app-link is-pending" key={platform}>{label} · próximamente</span>
                      );
                    })}
                  </div>
                  <button className="download-copy" type="button" onClick={() => void copyLink(qrUrl, app.id, app.name)}>
                    {copiedAppId === app.id ? <Check size={16} /> : <Copy size={16} />}
                    {copiedAppId === app.id ? "Enlace copiado" : "Copiar enlace"}
                  </button>
                </div>
                <a className="app-qr" href={qrUrl} aria-label={`Abrir página de descarga de ${app.name}`}>
                  <QRCodeSVG value={qrUrl} size={128} level="H" includeMargin />
                  <small>Escanea para {app.name}</small>
                </a>
              </article>
            );
          })}
        </section>

        <footer className="download-footer">© 2026 KroniX Tecnología S.A.S. <span>·</span> Detección automática de dispositivo <Smartphone size={14} /> <Monitor size={14} /></footer>
      </div>
    </main>
  );
}
