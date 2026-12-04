import AdminGoogleDashboard from "@/components/AdminGoogleDashboard";

export const metadata = {
  title: "Administración Google Suite & GTM | Capelton México",
  description: "Panel de control operativo e indicadores de conexión para Google Tag Manager, Search Console y Analytics.",
  robots: "noindex, nofollow",
};

export default function AdminPage() {
  return <AdminGoogleDashboard />;
}
