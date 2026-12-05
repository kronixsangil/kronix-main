export type Platform = "android" | "ios" | "desktop";
export type AppEntry = {
  id: string;
  name: string;
  audience: string;
  description: string;
  links: Record<Platform, string | null>;
};

export const apps: AppEntry[] = [
  {
    id: "customer",
    name: "KroniX",
    audience: "Clientes",
    description: "Pide servicios, entregas y productos de establecimientos de tu ciudad.",
    links: {
      android: "https://play.google.com/store/apps/details?id=co.kronix.customer",
      ios: "https://apps.apple.com/co/app/kronix/id6830770456",
      desktop: "https://buyer.kronix.co",
    },
  },
  {
    id: "workers",
    name: "KroniX Pro",
    audience: "Trabajadores",
    description: "Gestiona tu perfil y encuentra oportunidades para prestar tus servicios.",
    links: {
      android: "https://play.google.com/store/apps/details?id=co.kronix.workers",
      ios: null,
      desktop: null,
    },
  },
  {
    id: "stores",
    name: "Tiendas KroniX",
    audience: "Establecimientos",
    description: "Administra tu negocio y atiende pedidos desde el ecosistema KroniX.",
    links: {
      android: "https://play.google.com/store/apps/details?id=co.kronix.store",
      ios: "https://apps.apple.com/co/app/tiendas-kronix/id6832444236",
      desktop: null,
    },
  },
  {
    id: "ruta",
    name: "Ruta KroniX",
    audience: "Viajes compartidos",
    description: "Publica recorridos, consulta viajes y solicita puestos disponibles.",
    links: {
      android: "https://play.google.com/store/apps/details?id=co.kronix.rutakronix",
      ios: "https://apps.apple.com/co/app/ruta-kronix/id6831235789",
      desktop: null,
    },
  },
  {
    id: "carga",
    name: "Carga KroniX",
    audience: "Operación logística",
    description: "Herramientas para coordinar y hacer seguimiento a la operación de carga.",
    links: { android: null, ios: null, desktop: null },
  },
];

export function getApp(id: string | null | undefined) {
  return apps.find((app) => app.id === id) ?? apps[0];
}
