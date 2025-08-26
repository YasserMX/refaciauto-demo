"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import PartsSearchModule from "@/components/parts-search"
import ProvidersModule from "@/components/providers-module"
import {
  Building2,
  Package,
  RefreshCw,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Search,
  Upload,
  FileText,
  Bell,
  ExternalLink,
  Zap,
  Clock,
  DollarSign,
  User,
  Settings,
  SeparatorVerticalIcon as Separator,
} from "lucide-react"

export default function Dashboard() {
  const [activeModule, setActiveModule] = useState("home")

  const recentActivity = [
    {
      action: "Catálogo actualizado - AutoParts México",
      module: "Proveedores",
      time: "Hace 15 min",
      status: "success",
    },
    { action: "Nueva homologación completada", module: "IA", time: "Hace 32 min", status: "success" },
    { action: "Precio atípico detectado - Faro LED", module: "Alertas", time: "Hace 1 hora", status: "warning" },
    { action: "Sincronización con Audatex completada", module: "Integración", time: "Hace 2 horas", status: "success" },
  ]

  const audatexIntegrations = [
    { name: "AudaClaims Gold Web", status: "Conectado", lastSync: "Hace 30 min" },
    { name: "AudaTrace", status: "Conectado", lastSync: "Hace 45 min" },
    { name: "AudaConnect BMS API", status: "Conectado", lastSync: "Hace 1 hora" },
    { name: "InPart Audatex", status: "Conectado", lastSync: "Hace 2 horas" },
  ]

  const priceAlerts = [
    {
      part: "Faro LED Delantero Nissan Sentra",
      currentPrice: 4200,
      avgPrice: 3450,
      variance: "+21.7%",
      status: "high",
    },
    { part: "Defensa Trasera Toyota Corolla", currentPrice: 2800, avgPrice: 3200, variance: "-12.5%", status: "low" },
    { part: "Espejo Retrovisor Honda Civic", currentPrice: 1850, avgPrice: 1920, variance: "-3.6%", status: "normal" },
  ]

  const renderContent = () => {
    switch (activeModule) {
      case "search":
        return <PartsSearchModule />
      case "providers":
        return <ProvidersModule />
      case "audatex":
        return <AudatexModule />
      case "reports":
        return <ReportsModule />
      case "docs":
        return <DocsModule />
      case "settings":
        return <SettingsModule />
      default:
        return <HomeModule />
    }
  }

  const HomeModule = () => (
    <div className="space-y-6">
      {/* Indicadores Clave */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-qualitas-purple">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Piezas Homologadas</CardTitle>
            <Package className="h-4 w-4 text-qualitas-purple" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24,750</div>
            <div className="flex items-center mt-1">
              <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
              <p className="text-xs text-green-500">+1,250 esta semana</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-qualitas-teal">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Proveedores Activos</CardTitle>
            <Building2 className="h-4 w-4 text-qualitas-teal" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">67</div>
            <div className="flex items-center mt-1">
              <CheckCircle className="h-3 w-3 text-green-500 mr-1" />
              <p className="text-xs text-green-500">5 nuevos este mes</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Última Actualización</CardTitle>
            <RefreshCw className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Hace 15 min</div>
            <div className="flex items-center mt-1">
              <Clock className="h-3 w-3 text-blue-500 mr-1" />
              <p className="text-xs text-gray-500">3,420 piezas actualizadas</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alertas de Precios</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <div className="flex items-center mt-1">
              <DollarSign className="h-3 w-3 text-orange-500 mr-1" />
              <p className="text-xs text-orange-500">Precios atípicos detectados</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Accesos Directos */}
      <Card>
        <CardHeader>
          <CardTitle className="text-qualitas-purple">Accesos Directos</CardTitle>
          <CardDescription>Funcionalidades principales del claveteador</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              className="h-20 bg-qualitas-purple hover:bg-qualitas-dark flex flex-col items-center justify-center"
              onClick={() => setActiveModule("search")}
            >
              <Search className="h-6 w-6 mb-2" />
              <span>Búsqueda Avanzada</span>
            </Button>

            <Button
              variant="outline"
              className="h-20 border-qualitas-teal text-qualitas-teal hover:bg-qualitas-light flex flex-col items-center justify-center"
              onClick={() => setActiveModule("providers")}
            >
              <Upload className="h-6 w-6 mb-2" />
              <span>Cargar Catálogos</span>
            </Button>

            <Button
              variant="outline"
              className="h-20 border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light flex flex-col items-center justify-center"
              onClick={() => setActiveModule("reports")}
            >
              <FileText className="h-6 w-6 mb-2" />
              <span>Reportes de Homologación</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Alertas de Precios Atípicos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            <span>Alertas de Precios Atípicos</span>
          </CardTitle>
          <CardDescription>Piezas con precios fuera del rango promedio</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {priceAlerts.map((alert, index) => (
              <Alert
                key={index}
                className={`border-l-4 ${
                  alert.status === "high"
                    ? "border-l-red-500"
                    : alert.status === "low"
                      ? "border-l-green-500"
                      : "border-l-blue-500"
                }`}
              >
                <AlertDescription>
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{alert.part}</p>
                      <p className="text-sm text-gray-500">
                        Precio actual: ${alert.currentPrice.toLocaleString()} | Promedio: $
                        {alert.avgPrice.toLocaleString()}
                      </p>
                    </div>
                    <Badge
                      variant={
                        alert.status === "high" ? "destructive" : alert.status === "low" ? "default" : "secondary"
                      }
                    >
                      {alert.variance}
                    </Badge>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Integración con Audatex y Actividad Reciente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-qualitas-teal" />
              <span>Integración con Audatex</span>
            </CardTitle>
            <CardDescription>Estado de conexiones y sincronizaciones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {audatexIntegrations.map((integration, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <div>
                      <p className="font-medium text-sm">{integration.name}</p>
                      <p className="text-xs text-gray-500">Última sincronización: {integration.lastSync}</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">{integration.status}</Badge>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 border-qualitas-teal text-qualitas-teal"
              onClick={() => setActiveModule("audatex")}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Gestionar Audatex
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>Últimas acciones del sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  {activity.status === "success" ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.module} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Noticias y Actualizaciones */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-qualitas-purple" />
            <span>Noticias y Actualizaciones</span>
          </CardTitle>
          <CardDescription>Integraciones recientes y nuevas funcionalidades</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-l-4 border-l-qualitas-purple pl-4">
              <h4 className="font-medium">Nueva integración con InPart Audatex</h4>
              <p className="text-sm text-gray-600">
                Acceso directo a catálogos de piezas originales y compatibilidades oficiales.
              </p>
              <p className="text-xs text-gray-500 mt-1">Publicado hace 2 días</p>
            </div>

            <div className="border-l-4 border-l-qualitas-teal pl-4">
              <h4 className="font-medium">Mejoras en el motor de homologación IA</h4>
              <p className="text-sm text-gray-600">
                Precisión mejorada en un 15% para identificación de piezas equivalentes.
              </p>
              <p className="text-xs text-gray-500 mt-1">Publicado hace 1 semana</p>
            </div>

            <div className="border-l-4 border-l-blue-500 pl-4">
              <h4 className="font-medium">Mantenimiento programado</h4>
              <p className="text-sm text-gray-600">
                Actualización del sistema programada para el próximo domingo de 2:00 AM a 4:00 AM.
              </p>
              <p className="text-xs text-gray-500 mt-1">Programado para el 4 de febrero</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const AudatexModule = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Zap className="h-5 w-5 text-qualitas-teal" />
          <span>Gestión de Audatex</span>
        </CardTitle>
        <CardDescription>Configuración y monitoreo de integraciones con Audatex</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">Módulo de gestión de Audatex en desarrollo...</p>
      </CardContent>
    </Card>
  )

  const ReportsModule = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-qualitas-purple" />
          <span>Reportes y Analítica</span>
        </CardTitle>
        <CardDescription>Reportes de homologación y análisis de datos</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">Módulo de reportes en desarrollo...</p>
      </CardContent>
    </Card>
  )

  const DocsModule = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-blue-500" />
          <span>Documentación</span>
        </CardTitle>
        <CardDescription>Guías y documentación del sistema</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">Documentación del sistema en desarrollo...</p>
      </CardContent>
    </Card>
  )

  const SettingsModule = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="h-5 w-5 text-gray-600" />
          <span>Configuración</span>
        </CardTitle>
        <CardDescription>Configuración del sistema y preferencias</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">Configuración del sistema en desarrollo...</p>
      </CardContent>
    </Card>
  )

  return (
    <>
      <AppSidebar activeModule={activeModule} onModuleChange={setActiveModule} />
      <SidebarInset>
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-white px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex flex-1 items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold text-qualitas-purple">Claveteador de Refacciones</h1>
              <p className="text-sm text-qualitas-teal">Sistema Inteligente de Homologación</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar>
                    <AvatarImage src="/avatar.png" alt="Usuario" />
                    <AvatarFallback className="bg-qualitas-purple text-white">QS</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Perfil</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setActiveModule("settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Configuración</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Main Content */}
        <div className="flex flex-1 flex-col gap-4 p-4">{renderContent()}</div>
      </SidebarInset>
    </>
  )
}
