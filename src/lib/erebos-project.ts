import type { Tables } from "@/integrations/supabase/types";
import browserAsset from "@/assets/erebos-browser.png.asset.json";
import networkAsset from "@/assets/erebos-network-controls.png.asset.json";

const assetUrl = (url: string) => new URL(url, "https://code-craft-impact.lovable.app").href;

export const erebosProject: Partial<Tables<"projects">> = {
  id: "erebos",
  title: "Erebos Network & Browser",
  subtitle: "Open-Source Privacy-Netzwerk & Firefox-basierter Browser",
  description: "Ein zusammenhängendes Open-Source-Projekt für digitale Privatsphäre: Erebos Network erforscht anonymes Routing mit Onion-Schichten, Mixnet-Bausteinen und hybrider Post-Quanten-Kryptographie. Der zugehörige Firefox-basierte Browser verbindet eine eigene about:erebos-Oberfläche mit dem lokalen Netzwerk-Daemon. Forschungsprototyp / Beta – nicht produktionsreif und keine garantierte Anonymitätslösung.",
  features: [
    "Network: Python-Daemon, 3-Hop-Onion-Routing, Padding & Cover-Traffic",
    "Hybrid-Handshake mit X25519 + ML-KEM-1024; Peer-Discovery & Kademlia-DHT",
    "Browser: I2P-Proxy-Konfiguration, Netzwerkstatus, Sektor-Auswahl & Routing-Test",
    ".erebos-Domain-Auflösung über lokale HTTP-API; offene Dokumentation & Tests",
  ],
  tech_stack: ["Python", "asyncio", "Firefox / Gecko", "JavaScript", "HTML / CSS", "I2P", "ML-KEM", "pytest"],
  accent_color: "green",
};

export const erebosRepositories = [
  { label: "Network auf GitHub", url: "https://github.com/DataDruide/erebos-network" },
  { label: "Browser auf GitHub", url: "https://github.com/DataDruide/erebos-browser" },
];

export const erebosGallery = [
  { url: assetUrl(browserAsset.url), caption: "Browser-Startseite aus dem Originalcode – lokale Dienste nicht gestartet" },
  { url: assetUrl(networkAsset.url), caption: "Network-Steuerung im Browser: Sektoren, Routing & Domain-Auflösung" },
];

export const isErebosProject = (project: { id?: string; title?: string }) =>
  project.id === erebosProject.id || project.title === erebosProject.title;

export const withErebosProject = <T extends { id?: string; title?: string }>(projects: T[]) =>
  projects.some(isErebosProject) ? projects : [...projects, erebosProject];

export const erebosInquiry = (projectId: string, message: string) => ({
  project_id: projectId === erebosProject.id ? null : projectId || null,
  message: projectId === erebosProject.id ? `Projekt-Interesse: ${erebosProject.title}\n\n${message}` : message,
});