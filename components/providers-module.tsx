"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Building2,
  Upload,
  FileText,
  CheckCircle,
  AlertTriangle,
  Clock,
  Phone,
  Mail,
  MapPin,
  Star,
  Download,
  RefreshCw,
  Zap,
  ExternalLink,
} from "lucide-react"

interface Provider {
  id: string
  name: string
  contact: string
  email: string
  phone: string
  location: string
  status: "Activo" | "En Revisión" | "Inactivo"
  rating: number
  totalParts: number
  lastUpdate: string
  audatexIntegration: boolean
  catalogFormat: string
}

const mockProviders: Provider[] = [
  {
    id: "PROV-001",
    name: "AutoParts México",
    contact: "Juan Pérez",
    email: "juan.perez@autoparts.mx",
    phone: "+52 55 1234-5678",
    location: "Ciudad de México",
    status: "Activo",
    rating: 4.8,
    totalParts: 15420,
    lastUpdate: "Hace 15 min",
    audatexIntegration: true,
    catalogFormat: "API",
  },
  {
    id: "PROV-002",
    name: "Refacciones del Norte",
    contact: "María González",
    email: "maria@refaccionesnorte.com",
    phone: "+52 81 9876-5432",
    location: "Monterrey, NL",
    status: "Activo",
    rating: 4.5,
    totalParts: 8750,
    lastUpdate: "Hace 2 horas",
    audatexIntegration: false,
    catalogFormat: "Excel",
  },
  {
    id: "PROV-003",
    name: "Honda Genuine Parts",
    contact: "Carlos Yamamoto",
    email: "carlos@honda.mx",
    phone: "+52 55 5555-1234",
    location: "Guadalajara, JAL",
    status: "Activo",
    rating: 5.0,
    totalParts: 12300,
    lastUpdate: "Hace 1 hora",
    audatexIntegration: true,
    catalogFormat: "API",
  },
  {
    id: "PROV-004",
    name: "Distribuidora Automotriz SA",
    contact: "Ana Rodríguez",
    email: "ana@distautomotriz.com",
    phone: "+52 33 7777-8888",
    location: "Puebla, PUE",
    status: "En Revisión",
    rating: 4.2,
    totalParts: 5600,
    lastUpdate: "Hace 1 día",
    audatexIntegration: false,
    catalogFormat: "CSV",
  },
]

export default function ProvidersModule() {
  const [activeTab, setActiveTab] = useState("list")
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Activo":
        return "bg-green-100 text-green-800"
      case "En Revisión":
        return "bg-yellow-100 text-yellow-800"
      case "Inactivo":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const recentUpdates = [
    { provider: "AutoParts México", action: "Catálogo actualizado", parts: 1250, time: "Hace 15 min" },
    { provider: "Honda Genuine Parts", action: "Precios actualizados", parts: 890, time: "Hace 1 hora" },
    { provider: "Refacciones del Norte", action: "Nuevas piezas agregadas", parts: 340, time: "Hace 2 horas" },
    { provider: "VW Parts Center", action: "Inventario sincronizado", parts: 2100, time: "Hace 3 horas" },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-t-4 border-t-qualitas-purple">
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-lg bg-qualitas-purple text-white">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-2xl text-qualitas-purple">Gestión de Proveedores</CardTitle>
              <CardDescription className="text-lg">
                Administra proveedores, catálogos y sincronización con Audatex
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="list">Lista de Proveedores</TabsTrigger>
          <TabsTrigger value="catalogs">Carga de Catálogos</TabsTrigger>
          <TabsTrigger value="integration">Integración Audatex</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-6">
          {/* Estadísticas de Proveedores */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Proveedores</CardTitle>
                <Building2 className="h-4 w-4 text-qualitas-purple" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">67</div>
                <p className="text-xs text-muted-foreground">+5 nuevos este mes</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Activos</CardTitle>
                <CheckCircle className="h-4 w-4 text-green-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">58</div>
                <p className="text-xs text-green-500">86.6% del total</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Con Integración Audatex</CardTitle>
                <Zap className="h-4 w-4 text-qualitas-teal" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">34</div>
                <p className="text-xs text-qualitas-teal">50.7% integrados</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Rating Promedio</CardTitle>
                <Star className="h-4 w-4 text-yellow-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.6</div>
                <p className="text-xs text-muted-foreground">⭐ de 5.0</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabla de Proveedores */}
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Proveedores Registrados</CardTitle>
                <Button className="bg-qualitas-purple hover:bg-qualitas-dark">
                  <Building2 className="h-4 w-4 mr-2" />
                  Nuevo Proveedor
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-qualitas-light">
                  <TableRow>
                    <TableHead>Proveedor</TableHead>
                    <TableHead>Contacto</TableHead>
                    <TableHead>Ubicación</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Piezas</TableHead>
                    <TableHead>Audatex</TableHead>
                    <TableHead>Última Act.</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockProviders.map((provider) => (
                    <TableRow key={provider.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div>
                          <div className="font-medium">{provider.name}</div>
                          <div className="text-sm text-gray-500">{provider.id}</div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div>
                          <div className="font-medium">{provider.contact}</div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {provider.email}
                          </div>
                          <div className="text-sm text-gray-500 flex items-center">
                            <Phone className="h-3 w-3 mr-1" />
                            {provider.phone}
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 text-gray-400 mr-1" />
                          {provider.location}
                        </div>
                      </TableCell>

                      <TableCell>
                        <Badge className={getStatusColor(provider.status)}>{provider.status}</Badge>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 mr-1" />
                          <span>{provider.rating}</span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="font-medium">{provider.totalParts.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">{provider.catalogFormat}</div>
                      </TableCell>

                      <TableCell>
                        {provider.audatexIntegration ? (
                          <Badge className="bg-qualitas-teal text-white">
                            <Zap className="h-3 w-3 mr-1" />
                            Integrado
                          </Badge>
                        ) : (
                          <Badge variant="outline">No integrado</Badge>
                        )}
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 text-gray-400 mr-1" />
                          <span className="text-sm">{provider.lastUpdate}</span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedProvider(provider)}
                          className="border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
                        >
                          Ver Detalles
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Actualizaciones Recientes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <RefreshCw className="h-5 w-5 text-qualitas-teal" />
                <span>Seguimiento de Actualizaciones</span>
              </CardTitle>
              <CardDescription>Últimas actualizaciones de catálogos de proveedores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUpdates.map((update, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <div>
                        <p className="font-medium text-sm">{update.provider}</p>
                        <p className="text-xs text-gray-500">
                          {update.action} - {update.parts} piezas
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{update.time}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="catalogs" className="space-y-6">
          {/* Carga de Catálogos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5 text-qualitas-purple" />
                <span>Carga de Catálogos</span>
              </CardTitle>
              <CardDescription>Importa y valida catálogos de proveedores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-2 border-dashed border-gray-300 hover:border-qualitas-purple transition-colors">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    <FileText className="h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="font-medium mb-2">Archivo Excel/CSV</h3>
                    <p className="text-sm text-gray-500 text-center mb-4">
                      Arrastra y suelta tu archivo o haz clic para seleccionar
                    </p>
                    <Button variant="outline" className="border-qualitas-purple text-qualitas-purple">
                      Seleccionar Archivo
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-2 border-dashed border-gray-300 hover:border-qualitas-teal transition-colors">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    <Zap className="h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="font-medium mb-2">Conexión API</h3>
                    <p className="text-sm text-gray-500 text-center mb-4">
                      Configura la integración automática vía API
                    </p>
                    <Button variant="outline" className="border-qualitas-teal text-qualitas-teal">
                      Configurar API
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors">
                  <CardContent className="flex flex-col items-center justify-center p-6">
                    <ExternalLink className="h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="font-medium mb-2">Audatex Direct</h3>
                    <p className="text-sm text-gray-500 text-center mb-4">Sincronización directa con Audatex</p>
                    <Button variant="outline" className="border-blue-500 text-blue-500">
                      Conectar Audatex
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>

          {/* Validación de Datos */}
          <Card>
            <CardHeader>
              <CardTitle>Validación de Datos</CardTitle>
              <CardDescription>Estado de la última carga de catálogo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Piezas procesadas</span>
                    <span>3,420 / 3,500</span>
                  </div>
                  <Progress value={97.7} className="h-2 bg-gray-100" indicatorClassName="bg-qualitas-purple" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-sm">3,340 piezas válidas</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">80 con advertencias</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span className="text-sm">80 con errores</span>
                  </div>
                </div>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Se detectaron 80 inconsistencias en los datos. Revisa el reporte de validación para más detalles.
                  </AlertDescription>
                </Alert>

                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Descargar Reporte de Validación
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integration" className="space-y-6">
          {/* Integración con Audatex */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-qualitas-teal" />
                <span>Integración con Audatex</span>
              </CardTitle>
              <CardDescription>Configuración y estado de las conexiones con Audatex</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-4">APIs Disponibles</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">AudaConnect BMS API</p>
                        <p className="text-sm text-gray-500">Gestión de catálogos y precios</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Conectado</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">InPart Audatex</p>
                        <p className="text-sm text-gray-500">Catálogo de piezas originales</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Conectado</Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">AudaClaims Gold Web</p>
                        <p className="text-sm text-gray-500">Gestión de siniestros</p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Configurando</Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-4">Estadísticas de Sincronización</h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Compatibilidad con Audatex</span>
                        <span>87.5%</span>
                      </div>
                      <Progress value={87.5} className="h-2 bg-gray-100" indicatorClassName="bg-qualitas-teal" />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-qualitas-purple">21,650</div>
                        <div className="text-sm text-gray-500">Piezas sincronizadas</div>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-qualitas-teal">34</div>
                        <div className="text-sm text-gray-500">Proveedores integrados</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex space-x-4">
                <Button className="bg-qualitas-purple hover:bg-qualitas-dark">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Sincronizar Ahora
                </Button>
                <Button variant="outline" className="border-qualitas-teal text-qualitas-teal">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Acceder a Audatex
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modal de Detalles del Proveedor */}
      {selectedProvider && (
        <Card className="border-2 border-qualitas-purple">
          <CardHeader className="bg-qualitas-light">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-xl text-qualitas-purple">{selectedProvider.name}</CardTitle>
                <CardDescription>Información detallada del proveedor</CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedProvider(null)}
                className="border-qualitas-purple text-qualitas-purple hover:bg-white"
              >
                ✕
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-qualitas-purple">Información de Contacto</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    <span>{selectedProvider.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span>{selectedProvider.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span>{selectedProvider.location}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-qualitas-teal">Estadísticas</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Total de piezas:</span>
                    <span className="font-medium">{selectedProvider.totalParts.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Rating:</span>
                    <span className="font-medium">⭐ {selectedProvider.rating}/5.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estado:</span>
                    <Badge className={getStatusColor(selectedProvider.status)}>{selectedProvider.status}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Formato:</span>
                    <span className="font-medium">{selectedProvider.catalogFormat}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-qualitas-purple">Acciones</h4>
                <div className="space-y-2">
                  <Button className="w-full bg-qualitas-purple hover:bg-qualitas-dark" size="sm">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Actualizar Catálogo
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-qualitas-teal text-qualitas-teal hover:bg-qualitas-light"
                    size="sm"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Ver Historial
                  </Button>
                  {selectedProvider.audatexIntegration && (
                    <Button variant="outline" className="w-full border-blue-500 text-blue-500" size="sm">
                      <Zap className="h-4 w-4 mr-2" />
                      Configurar Audatex
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
