import type { Metadata } from "next";
import DownloadChooser from "./download-chooser";
import "./download.css";

export const metadata: Metadata = {
  title: "Descarga KroniX | KroniX",
  description: "Descarga KroniX en tu celular o abre la experiencia web desde tu computador.",
  alternates: { canonical: "/descargar" },
};

export default function DownloadPage() {
  return <DownloadChooser />;
}
