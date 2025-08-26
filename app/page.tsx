"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Database,
  Brain,
  DollarSign,
  Search,
  Package,
  TrendingUp,
  BarChart3,
  Shield,
  Upload,
  CheckCircle,
  AlertTriangle,
  Users,
  Car,
  Settings,
} from "lucide-react"
import PartsSearchModule from "@/components/parts-search"

export default function AutomotivePartsHomologationPlatform() {
  const [activeModule, setActiveModule] = useState("dashboard")
  const router = useRouter()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")

    if (isLoggedIn) {
      router.push("/dashboard")
    } else {
      router.push("/login")
    }
  }, [router])

  const modules = [
    {
      id: "ingestion",
      title: "Ingesta y Normalización",
      description: "Importación y estandarización de datos",
      icon: Database,
      color: "bg-blue-500",
      stats: { processed: 15420, errors: 23, success: 99.8 },
    },
    {
      id: "classification",
      title: "Clasificación Inteligente",
      description: "Homologación automática por IA",
      icon: Brain,
      color: "bg-purple-500",
      stats: { homologated: 8750, pending: 145, accuracy: 94.2 },
    },
    {
      id: "pricing",
      title: "Pricing Inteligente",
      description: "Cálculo de precios de referencia",
      icon: DollarSign,
      color: "bg-green-500",
      stats: { avgPrice: 2450, outliers: 12, coverage: 87.5 },
    },
    {
      id: "evaluation",
      title: "Evaluación de Cotizaciones",
      description: "Validación rápida y certera",
      icon: Search,
      color: "bg-orange-500",
      stats: { evaluated: 1250, approved: 1180, rejected: 70 },
    },
    {
      id: "baskets",
      title: "Canastas Básicas",
      description: "Gestión de grupos representativos",
      icon: Package,
      color: "bg-cyan-500",
      stats: { baskets: 45, parts: 3200, coverage: 92.1 },
    },
    {
      id: "learning",
      title: "Aprendizaje Continuo",
      description: "Mejora automática del sistema",
      icon: TrendingUp,
      color: "bg-indigo-500",
      stats: { feedback: 890, accuracy: "+2.3%", models: 12 },
    },
    {
      id: "analytics",
      title: "Reportes y Analítica",
      description: "Dashboards y KPIs",
      icon: BarChart3,
      color: "bg-pink-500",
      stats: { reports: 156, alerts: 8, users: 45 },
    },
    {
      id: "security",
      title: "Administración",
      description: "Seguridad y control de accesos",
      icon: Shield,
      color: "bg-red-500",
      stats: { users: 45, roles: 8, sessions: 23 },
    },
  ]

  const recentActivity = [
    { action: "Nuevo lote procesado", module: "Ingesta", time: "Hace 5 min", status: "success" },
    { action: "Homologación completada", module: "Clasificación", time: "Hace 12 min", status: "success" },
    { action: "Precio fuera de rango detectado", module: "Pricing", time: "Hace 18 min", status: "warning" },
    { action: "Cotización evaluada", module: "Evaluación", time: "Hace 25 min", status: "success" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Car className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AutoParts AI</h1>
                <p className="text-sm text-gray-500">Plataforma de Homologación Inteligente</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-green-600 border-green-600">
                Sistema Activo
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Configuración
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeModule} onValueChange={setActiveModule} className="space-y-6">
          <TabsList className="grid w-full grid-cols-10">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="search">Búsqueda</TabsTrigger>
            {modules.map((module) => (
              <TabsTrigger key={module.id} value={module.id} className="text-xs">
                {module.title.split(" ")[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* KPIs Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Piezas Homologadas</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8,750</div>
                  <p className="text-xs text-muted-foreground">+12% vs mes anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Precio Promedio</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$2,450</div>
                  <p className="text-xs text-muted-foreground">-3.2% vs mes anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Precisión IA</CardTitle>
                  <Brain className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">94.2%</div>
                  <p className="text-xs text-muted-foreground">+2.3% vs mes anterior</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-lg bg-red-500 text-white">
                      <Users className="h-5 w-5" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      Activo
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">Usuarios Activos</CardTitle>
                  <CardDescription className="text-sm">23 evaluadores activos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="capitalize text-muted-foreground">Usuarios:</span>
                      <span className="font-medium">45</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Modules Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {modules.map((module) => {
                const IconComponent = module.icon
                return (
                  <Card
                    key={module.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setActiveModule(module.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className={`p-2 rounded-lg ${module.color} text-white`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          Activo
                        </Badge>
                      </div>
                      <CardTitle className="text-lg">{module.title}</CardTitle>
                      <CardDescription className="text-sm">{module.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {Object.entries(module.stats).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="capitalize text-muted-foreground">{key}:</span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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

              <Card>
                <CardHeader>
                  <CardTitle>Estado del Sistema</CardTitle>
                  <CardDescription>Rendimiento general de la plataforma</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Procesamiento de Datos</span>
                      <span>87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Precisión de Homologación</span>
                      <span>94%</span>
                    </div>
                    <Progress value={94} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Cobertura de Precios</span>
                      <span>92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="search" className="space-y-6">
            <PartsSearchModule />
          </TabsContent>

          {/* Module-specific content */}
          {modules.map((module) => (
            <TabsContent key={module.id} value={module.id}>
              <ModuleDetail module={module} />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  )
}

function ModuleDetail({ module }: { module: any }) {
  const IconComponent = module.icon

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-lg ${module.color} text-white`}>
              <IconComponent className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-2xl">{module.title}</CardTitle>
              <CardDescription className="text-lg">{module.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Funcionalidades Principales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {getModuleFunctionalities(module.id).map((func, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm">{func}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Métricas Actuales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(module.stats).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="capitalize text-muted-foreground">{key}:</span>
                      <span className="font-medium">{value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button className="w-full" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  Cargar Datos
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Ver Reportes
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <Settings className="h-4 w-4 mr-2" />
                  Configurar
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function getModuleFunctionalities(moduleId: string): string[] {
  const functionalities: Record<string, string[]> = {
    ingestion: [
      "Importación desde Excel/APIs",
      "Limpieza automática de textos",
      "Detección de inconsistencias",
      "Conversión de unidades",
      "Homologación semántica",
    ],
    classification: [
      "Motor de IA semántico",
      "Agrupación por posición",
      "Clasificación por categoría",
      "Generación de ID homologado",
      "Gestión de canastas",
    ],
    pricing: [
      "Cálculo de precios promedio",
      "Eliminación de outliers",
      "Segmentación por condición",
      "Modelos predictivos",
      "Visualización histórica",
    ],
    evaluation: [
      "Buscador inteligente",
      "Comparativa de precios",
      "Recomendaciones automáticas",
      "Semáforo de razonabilidad",
      "Sistema de comentarios",
    ],
    baskets: [
      "Administración dinámica",
      "Inclusión/exclusión automática",
      "Análisis de representatividad",
      "Reportes de cobertura",
      "Gestión por segmento",
    ],
    learning: [
      "Reentrenamiento automático",
      "Corrección de agrupaciones",
      "Registro de validaciones",
      "Ajustes dinámicos",
      "Feedback continuo",
    ],
    analytics: [
      "Dashboard de KPIs",
      "Reportes descargables",
      "Alertas automáticas",
      "Ranking de proveedores",
      "Análisis de tendencias",
    ],
    security: [
      "Gestión de usuarios",
      "Control de roles",
      "Historial de acciones",
      "Control de versiones",
      "Integración SSO",
    ],
  }

  return functionalities[moduleId] || []
}
