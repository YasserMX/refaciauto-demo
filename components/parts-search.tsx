"use client"

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Filter,
  Download,
  Eye,
  AlertCircle,
  CheckCircle,
  XCircle,
  Package,
  DollarSign,
  Building2,
  Settings,
  Wrench,
  Zap,
  Star,
  Car,
  Tag,
  Calendar,
  Compass,
} from "lucide-react"
import React from "react"

interface Part {
  id: string
  name: string
  description: string
  brand: string
  model: string
  year: string
  category: string
  subcategory: string
  position: string
  cost: number
  inventory: number
  supplier: string
  supplierRating: number
  condition: "Nueva" | "Usada" | "Genérica" | "Original"
  priceStatus: "normal" | "high" | "low"
  lastUpdated: string
  weight: number
  dimensions: string
  material: string
  warranty: string
  oem: string
  compatibility: string[]
  technicalSpecs: {
    voltage?: string
    power?: string
    resistance?: string
    capacity?: string
    pressure?: string
    temperature?: string
  }
}

// Generar más de 200 piezas de muestra
const generateMockParts = (): Part[] => {
  const brands = [
    "Nissan",
    "Toyota",
    "Honda",
    "Volkswagen",
    "Chevrolet",
    "Ford",
    "Mazda",
    "Hyundai",
    "Kia",
    "BMW",
    "Mercedes-Benz",
    "Audi",
    "Peugeot",
    "Renault",
    "Fiat",
  ]
  const models = [
    "Sentra",
    "Corolla",
    "Civic",
    "Jetta",
    "Aveo",
    "Focus",
    "Mazda3",
    "Elantra",
    "Rio",
    "Serie 3",
    "Clase C",
    "A4",
    "208",
    "Logan",
    "Uno",
  ]
  const categories = [
    "Carrocería",
    "Motor",
    "Transmisión",
    "Suspensión",
    "Frenos",
    "Eléctrico",
    "Iluminación",
    "Interior",
    "Escape",
    "Refrigeración",
  ]
  const subcategories = {
    Carrocería: ["Defensa", "Puerta", "Capó", "Cajuela", "Espejo", "Parrilla", "Moldura"],
    Motor: ["Filtro", "Bujía", "Correa", "Bomba", "Sensor", "Válvula", "Pistón"],
    Transmisión: ["Clutch", "Banda", "Aceite", "Filtro", "Sincronizador", "Diferencial"],
    Suspensión: ["Amortiguador", "Resorte", "Barra", "Rótula", "Buje", "Brazo"],
    Frenos: ["Pastilla", "Disco", "Tambor", "Balata", "Cilindro", "Manguera"],
    Eléctrico: ["Batería", "Alternador", "Marcha", "Fusible", "Relay", "Cableado"],
    Iluminación: ["Faro", "Calavera", "Direccional", "Foco", "Balastro", "LED"],
    Interior: ["Asiento", "Volante", "Tablero", "Alfombra", "Cinturón", "Manija"],
    Escape: ["Silenciador", "Tubo", "Catalizador", "Resonador", "Múltiple"],
    Refrigeración: ["Radiador", "Ventilador", "Termostato", "Manguera", "Bomba"],
  }
  const positions = ["Delantero", "Trasero", "Izquierdo", "Derecho", "Central", "Superior", "Inferior"]
  const conditions: Part["condition"][] = ["Nueva", "Usada", "Genérica", "Original"]
  const suppliers = [
    "AutoParts México",
    "Refacciones del Norte",
    "Honda Genuine Parts",
    "VW Parts Center",
    "GM Parts México",
    "Ford Autopartes",
    "Toyota Parts",
    "Nissan Refacciones",
    "Distribuidora Central",
    "Parts Express",
  ]
  const materials = ["Acero", "Aluminio", "Plástico", "Fibra de vidrio", "Carbón", "Caucho", "Cerámica", "Cobre"]

  const parts: Part[] = []

  for (let i = 1; i <= 250; i++) {
    const brand = brands[Math.floor(Math.random() * brands.length)]
    const model = models[Math.floor(Math.random() * models.length)]
    const category = categories[Math.floor(Math.random() * categories.length)]
    const subcategory = subcategories[category][Math.floor(Math.random() * subcategories[category].length)]
    const position = positions[Math.floor(Math.random() * positions.length)]
    const condition = conditions[Math.floor(Math.random() * conditions.length)]
    const supplier = suppliers[Math.floor(Math.random() * suppliers.length)]
    const material = materials[Math.floor(Math.random() * materials.length)]

    const part: Part = {
      id: `PART-${i.toString().padStart(3, "0")}`,
      name: `${subcategory} ${position}`,
      description: `${subcategory} ${position.toLowerCase()} para ${brand} ${model}`,
      brand,
      model,
      year: `${2015 + Math.floor(Math.random() * 9)}-${2020 + Math.floor(Math.random() * 4)}`,
      category,
      subcategory,
      position,
      cost: Math.floor(Math.random() * 8000) + 500,
      inventory: Math.floor(Math.random() * 50),
      supplier,
      supplierRating: Math.round((Math.random() * 2 + 3) * 10) / 10,
      condition,
      priceStatus: Math.random() > 0.8 ? (Math.random() > 0.5 ? "high" : "low") : "normal",
      lastUpdated: `2024-01-${Math.floor(Math.random() * 30) + 1}`,
      weight: Math.round((Math.random() * 10 + 0.5) * 100) / 100,
      dimensions: `${Math.floor(Math.random() * 50) + 10}x${Math.floor(Math.random() * 30) + 5}x${Math.floor(Math.random() * 20) + 3} cm`,
      material,
      warranty: `${Math.floor(Math.random() * 24) + 6} meses`,
      oem: `${brand.substring(0, 3).toUpperCase()}-${Math.floor(Math.random() * 900000) + 100000}`,
      compatibility: [model, models[Math.floor(Math.random() * models.length)]],
      technicalSpecs:
        category === "Eléctrico"
          ? {
              voltage: `${Math.floor(Math.random() * 12) + 12}V`,
              power: `${Math.floor(Math.random() * 200) + 50}W`,
              resistance: `${Math.floor(Math.random() * 100) + 10}Ω`,
            }
          : category === "Motor"
            ? {
                capacity: `${Math.floor(Math.random() * 5) + 1}L`,
                pressure: `${Math.floor(Math.random() * 50) + 10} PSI`,
                temperature: `${Math.floor(Math.random() * 200) + 50}°C`,
              }
            : {},
    }

    parts.push(part)
  }

  return parts
}

const mockParts = generateMockParts()

export default function PartsSearchModule() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedBrands, setSelectedBrands] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedConditions, setSelectedConditions] = useState<string[]>([])
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([])
  const [selectedPositions, setSelectedPositions] = useState<string[]>([])
  const [selectedPart, setSelectedPart] = useState<Part | null>(null)
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })
  const [yearRange, setYearRange] = useState({ min: "", max: "" })
  const [vinSearch, setVinSearch] = useState("")
  const [showAdvancedModal, setShowAdvancedModal] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [selectedParts, setSelectedParts] = useState<string[]>([])
  const [selectedModels, setSelectedModels] = useState<string[]>([])
  const [selectedVersions, setSelectedVersions] = useState<string[]>([])
  const [selectedGeographicZone, setSelectedGeographicZone] = useState<string[]>([])

  const brands = Array.from(new Set(mockParts.map((part) => part.brand))).sort()
  const categories = Array.from(new Set(mockParts.map((part) => part.category))).sort()
  const subcategories = Array.from(new Set(mockParts.map((part) => part.subcategory))).sort()
  const positions = Array.from(new Set(mockParts.map((part) => part.position))).sort()
  const conditions = Array.from(new Set(mockParts.map((part) => part.condition))).sort()
  const parts = Array.from(new Set(mockParts.map((part) => part.name))).sort()
  const models = Array.from(new Set(mockParts.map((part) => part.model))).sort()
  const versions = ["GLI", "XLE", "SE", "Sport", "Luxury", "Base", "Premium", "Hybrid"]
  const geographicZones = ["CDMX", "Guadalajara", "Monterrey", "Puebla", "Tijuana", "León", "Mérida", "Querétaro"]

  const filteredParts = useMemo(() => {
    return mockParts.filter((part) => {
      const matchesSearch =
        part.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        part.oem.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesBrands = selectedBrands.length === 0 || selectedBrands.includes(part.brand)
      const matchesCategories = selectedCategories.length === 0 || selectedCategories.includes(part.category)
      const matchesConditions = selectedConditions.length === 0 || selectedConditions.includes(part.condition)
      const matchesSubcategories =
        selectedSubcategories.length === 0 || selectedSubcategories.includes(part.subcategory)
      const matchesPositions = selectedPositions.length === 0 || selectedPositions.includes(part.position)
      const matchesParts = selectedParts.length === 0 || selectedParts.includes(part.name)
      const matchesModels = selectedModels.length === 0 || selectedModels.includes(part.model)
      const matchesVersions =
        selectedVersions.length === 0 ||
        selectedVersions.some((version) => part.description.toLowerCase().includes(version.toLowerCase()))
      const matchesGeographicZone =
        selectedGeographicZone.length === 0 || selectedGeographicZone.includes(part.supplier.split(" ")[0])

      const matchesPriceRange =
        (!priceRange.min || part.cost >= Number.parseInt(priceRange.min)) &&
        (!priceRange.max || part.cost <= Number.parseInt(priceRange.max))

      const matchesYearRange =
        (!yearRange.min || Number.parseInt(part.year.split("-")[0]) >= Number.parseInt(yearRange.min)) &&
        (!yearRange.max || Number.parseInt(part.year.split("-")[1]) <= Number.parseInt(yearRange.max))

      const matchesVin =
        !vinSearch || part.compatibility.some((comp) => comp.toLowerCase().includes(vinSearch.toLowerCase()))

      return (
        matchesSearch &&
        matchesBrands &&
        matchesCategories &&
        matchesConditions &&
        matchesSubcategories &&
        matchesPositions &&
        matchesParts &&
        matchesModels &&
        matchesVersions &&
        matchesGeographicZone &&
        matchesPriceRange &&
        matchesYearRange &&
        matchesVin
      )
    })
  }, [
    searchTerm,
    selectedBrands,
    selectedCategories,
    selectedConditions,
    selectedSubcategories,
    selectedPositions,
    selectedParts,
    selectedModels,
    selectedVersions,
    selectedGeographicZone,
    priceRange,
    yearRange,
    vinSearch,
  ])

  const totalPages = Math.ceil(filteredParts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentParts = filteredParts.slice(startIndex, endIndex)

  // Reset to first page when filters change
  React.useEffect(() => {
    setCurrentPage(1)
  }, [filteredParts.length])

  const handleCheckboxChange = (value: string, selectedArray: string[], setSelectedArray: (arr: string[]) => void) => {
    if (selectedArray.includes(value)) {
      setSelectedArray(selectedArray.filter((item) => item !== value))
    } else {
      setSelectedArray([...selectedArray, value])
    }
  }

  const getSimilarParts = (currentPart: Part) => {
    return mockParts
      .filter((part) => part.id !== currentPart.id)
      .map((part) => {
        let similarity = 0

        // Misma categoría +30%
        if (part.category === currentPart.category) similarity += 30

        // Misma subcategoría +25%
        if (part.subcategory === currentPart.subcategory) similarity += 25

        // Misma marca +20%
        if (part.brand === currentPart.brand) similarity += 20

        // Mismo modelo +15%
        if (part.model === currentPart.model) similarity += 15

        // Misma posición +10%
        if (part.position === currentPart.position) similarity += 10

        return { ...part, similarity }
      })
      .filter((part) => part.similarity > 30)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 6)
  }

  const getPriceStatusColor = (status: string) => {
    switch (status) {
      case "high":
        return "text-red-600 bg-red-50"
      case "low":
        return "text-green-600 bg-green-50"
      default:
        return "text-qualitas-purple bg-qualitas-light"
    }
  }

  const getPriceStatusIcon = (status: string) => {
    switch (status) {
      case "high":
        return <AlertCircle className="h-4 w-4" />
      case "low":
        return <CheckCircle className="h-4 w-4" />
      default:
        return <CheckCircle className="h-4 w-4" />
    }
  }

  const getInventoryStatus = (inventory: number) => {
    if (inventory <= 5) return { color: "text-red-600", status: "Bajo" }
    if (inventory <= 15) return { color: "text-yellow-600", status: "Medio" }
    return { color: "text-green-600", status: "Alto" }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-t-4 border-t-qualitas-purple">
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-lg bg-qualitas-purple text-white">
              <Search className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-2xl text-qualitas-purple">Búsqueda de Piezas</CardTitle>
              <CardDescription className="text-lg">
                Encuentra refacciones, compara precios y verifica inventario
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Search and Filters - Diseño Amigable */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center space-x-2 text-qualitas-teal">
              <Filter className="h-5 w-5" />
              <span>Búsqueda Rápida</span>
            </CardTitle>
            <Button
              variant="outline"
              onClick={() => setShowAdvancedModal(true)}
              className="border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
            >
              <Settings className="h-4 w-4 mr-2" />
              Búsqueda Avanzada
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Campo de búsqueda principal */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Buscar por nombre, descripción, marca, modelo o OEM..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 border-2 border-qualitas-teal/30 focus-visible:ring-qualitas-purple h-12 text-lg"
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Ejemplo: "fascia Jetta 2017" o "faro delantero Sentra"</p>
          </div>

          {/* Filtros principales en formato amigable */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Selector de Marca */}
            <div>
              <label className="text-sm font-medium mb-2 block flex items-center">
                <Car className="h-4 w-4 mr-2 text-qualitas-purple" />
                Marca del Vehículo
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                {brands.slice(0, 10).map((brand) => (
                  <div
                    key={brand}
                    className={`px-3 py-2 rounded-md cursor-pointer border text-sm transition-colors ${
                      selectedBrands.includes(brand)
                        ? "bg-qualitas-purple text-white border-qualitas-purple"
                        : "bg-white hover:bg-qualitas-light border-gray-200"
                    }`}
                    onClick={() => handleCheckboxChange(brand, selectedBrands, setSelectedBrands)}
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>

            {/* Selector de Modelo */}
            <div>
              <label className="text-sm font-medium mb-2 block flex items-center">
                <Tag className="h-4 w-4 mr-2 text-qualitas-teal" />
                Modelo del Vehículo
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto">
                {models.slice(0, 10).map((model) => (
                  <div
                    key={model}
                    className={`px-3 py-2 rounded-md cursor-pointer border text-sm transition-colors ${
                      selectedModels.includes(model)
                        ? "bg-qualitas-teal text-white border-qualitas-teal"
                        : "bg-white hover:bg-qualitas-light border-gray-200"
                    }`}
                    onClick={() => handleCheckboxChange(model, selectedModels, setSelectedModels)}
                  >
                    {model}
                  </div>
                ))}
              </div>
            </div>

            {/* Selector de Año y Posición */}
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-qualitas-purple" />
                  Año del Vehículo
                </label>
                <div className="flex space-x-2">
                  <Input
                    placeholder="Desde"
                    type="number"
                    value={yearRange.min}
                    onChange={(e) => setYearRange({ ...yearRange, min: e.target.value })}
                    className="border-qualitas-teal/30"
                  />
                  <Input
                    placeholder="Hasta"
                    type="number"
                    value={yearRange.max}
                    onChange={(e) => setYearRange({ ...yearRange, max: e.target.value })}
                    className="border-qualitas-teal/30"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block flex items-center">
                  <Compass className="h-4 w-4 mr-2 text-qualitas-teal" />
                  Posición (Opcional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Delantero", "Trasero", "Izquierdo", "Derecho"].map((pos) => (
                    <Badge
                      key={pos}
                      variant={selectedPositions.includes(pos) ? "default" : "outline"}
                      className={`cursor-pointer ${
                        selectedPositions.includes(pos)
                          ? "bg-qualitas-purple hover:bg-qualitas-dark"
                          : "hover:bg-qualitas-light"
                      }`}
                      onClick={() => handleCheckboxChange(pos, selectedPositions, setSelectedPositions)}
                    >
                      {pos}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <Badge variant="outline" className="text-lg px-3 py-1 border-qualitas-purple text-qualitas-purple">
            {filteredParts.length} registros en base de datos
          </Badge>
          <span className="text-sm text-muted-foreground">
            Mostrando {startIndex + 1}-{Math.min(endIndex, filteredParts.length)} de {filteredParts.length}
          </span>
          {searchTerm && <span className="text-sm text-muted-foreground">Búsqueda: "{searchTerm}"</span>}
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Mostrar:</span>
          <select
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value))
              setCurrentPage(1)
            }}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value={10}>10</option>
            <option value={15}>15</option>
            <option value={25}>25</option>
          </select>
          <Button
            variant="outline"
            size="sm"
            className="border-qualitas-teal text-qualitas-teal hover:bg-qualitas-light"
          >
            <Download className="h-4 w-4 mr-2" />
            Exportar Resultados
          </Button>
        </div>
      </div>

      {/* Results Table */}
      <Card>
        <CardContent className="p-0">
          <div className="max-h-96 overflow-y-auto">
            <Table>
              <TableHeader className="bg-qualitas-light sticky top-0 z-10">
                <TableRow>
                  <TableHead>Pieza</TableHead>
                  <TableHead>Homologación IA</TableHead>
                  <TableHead>Marca/Modelo</TableHead>
                  <TableHead>Costo</TableHead>
                  <TableHead>Inventario</TableHead>
                  <TableHead>Proveedor</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentParts.map((part) => {
                  const inventoryStatus = getInventoryStatus(part.inventory)
                  return (
                    <TableRow key={part.id} className="hover:bg-gray-50">
                      <TableCell>
                        <div>
                          <div className="font-medium">{part.name}</div>
                          <div className="text-sm text-muted-foreground">{part.description}</div>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className="text-xs border-qualitas-purple text-qualitas-purple">
                              {part.category}
                            </Badge>
                            <Badge variant="secondary" className="text-xs bg-qualitas-light text-qualitas-purple">
                              {part.condition}
                            </Badge>
                            <span className="text-xs text-gray-500">OEM: {part.oem}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Badge className="bg-green-100 text-green-800 text-xs">Homologada</Badge>
                          <span className="text-xs text-gray-500">95% confianza</span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div>
                          <div className="font-medium">{part.brand}</div>
                          <div className="text-sm text-muted-foreground">{part.model}</div>
                          <div className="text-xs text-muted-foreground">{part.year}</div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-qualitas-teal" />
                          <span className="font-bold text-lg">${part.cost.toLocaleString()}</span>
                        </div>
                        <div className={`flex items-center space-x-1 text-xs ${getPriceStatusColor(part.priceStatus)}`}>
                          {getPriceStatusIcon(part.priceStatus)}
                          <span className="capitalize">
                            {part.priceStatus === "normal"
                              ? "Precio normal"
                              : part.priceStatus === "high"
                                ? "Precio alto"
                                : "Precio bajo"}
                          </span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Package className="h-4 w-4 text-qualitas-purple" />
                          <span className="font-medium">{part.inventory} unidades</span>
                        </div>
                        <div className={`text-xs ${inventoryStatus.color}`}>Stock {inventoryStatus.status}</div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Building2 className="h-4 w-4 text-qualitas-teal" />
                          <div>
                            <div className="font-medium">{part.supplier}</div>
                            <div className="flex items-center space-x-1 text-xs">
                              <span>⭐ {part.supplierRating}</span>
                              <span className="text-muted-foreground">rating</span>
                            </div>
                          </div>
                        </div>
                      </TableCell>

                      <TableCell>
                        <div className="flex items-center space-x-1">
                          {part.inventory > 0 ? (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-500" />
                          )}
                          <span className="text-xs">{part.inventory > 0 ? "Disponible" : "Agotado"}</span>
                        </div>
                      </TableCell>

                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedPart(part)}
                          className="border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Ver
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
          >
            Anterior
          </Button>

          <div className="flex space-x-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum
              if (totalPages <= 5) {
                pageNum = i + 1
              } else if (currentPage <= 3) {
                pageNum = i + 1
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i
              } else {
                pageNum = currentPage - 2 + i
              }

              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNum)}
                  className={
                    currentPage === pageNum
                      ? "bg-qualitas-purple hover:bg-qualitas-dark"
                      : "border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
                  }
                >
                  {pageNum}
                </Button>
              )
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
          >
            Siguiente
          </Button>
        </div>
      )}

      {/* Advanced Search Modal */}
      {showAdvancedModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-7xl w-full max-h-[90vh] overflow-y-auto">
            <Card className="border-2 border-qualitas-purple">
              <CardHeader className="bg-qualitas-light">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-qualitas-purple">Búsqueda Avanzada</CardTitle>
                    <CardDescription>Filtros adicionales para búsquedas más precisas</CardDescription>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowAdvancedModal(false)}
                    className="border-qualitas-purple text-qualitas-purple hover:bg-white"
                  >
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {/* Búsqueda principal */}
                  <div className="lg:col-span-3">
                    <label className="text-sm font-medium mb-2 block">Búsqueda General</label>
                    <Input
                      placeholder="Buscar por nombre, descripción, marca, modelo, OEM..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full border-qualitas-teal/30 focus-visible:ring-qualitas-purple"
                    />
                  </div>

                  {/* VIN Search */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Búsqueda por VIN</label>
                    <Input
                      placeholder="Ingrese VIN del vehículo..."
                      value={vinSearch}
                      onChange={(e) => setVinSearch(e.target.value)}
                      className="border-qualitas-teal/30 focus-visible:ring-qualitas-purple"
                    />
                  </div>

                  {/* Price Range */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Rango de Precios</label>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Min"
                        type="number"
                        value={priceRange.min}
                        onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                        className="border-qualitas-teal/30"
                      />
                      <Input
                        placeholder="Max"
                        type="number"
                        value={priceRange.max}
                        onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                        className="border-qualitas-teal/30"
                      />
                    </div>
                  </div>

                  {/* Year Range */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Rango de Años</label>
                    <div className="flex space-x-2">
                      <Input
                        placeholder="Desde"
                        type="number"
                        value={yearRange.min}
                        onChange={(e) => setYearRange({ ...yearRange, min: e.target.value })}
                        className="border-qualitas-teal/30"
                      />
                      <Input
                        placeholder="Hasta"
                        type="number"
                        value={yearRange.max}
                        onChange={(e) => setYearRange({ ...yearRange, max: e.target.value })}
                        className="border-qualitas-teal/30"
                      />
                    </div>
                  </div>

                  {/* Versión o Submodelo */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Versión o Submodelo</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {versions.map((version) => (
                        <div key={version} className="flex items-center space-x-2">
                          <Checkbox
                            id={`version-${version}`}
                            checked={selectedVersions.includes(version)}
                            onCheckedChange={() => handleCheckboxChange(version, selectedVersions, setSelectedVersions)}
                          />
                          <label htmlFor={`version-${version}`} className="text-sm">
                            {version}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Número de Parte OEM */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Número de Parte (OEM)</label>
                    <Input
                      placeholder="Ingrese código OEM..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="border-qualitas-teal/30 focus-visible:ring-qualitas-purple"
                    />
                  </div>

                  {/* Zona Geográfica */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Zona Geográfica</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {geographicZones.map((zone) => (
                        <div key={zone} className="flex items-center space-x-2">
                          <Checkbox
                            id={`zone-${zone}`}
                            checked={selectedGeographicZone.includes(zone)}
                            onCheckedChange={() =>
                              handleCheckboxChange(zone, selectedGeographicZone, setSelectedGeographicZone)
                            }
                          />
                          <label htmlFor={`zone-${zone}`} className="text-sm">
                            {zone}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Brands */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Marcas</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {brands.map((brand) => (
                        <div key={brand} className="flex items-center space-x-2">
                          <Checkbox
                            id={`adv-brand-${brand}`}
                            checked={selectedBrands.includes(brand)}
                            onCheckedChange={() => handleCheckboxChange(brand, selectedBrands, setSelectedBrands)}
                          />
                          <label htmlFor={`adv-brand-${brand}`} className="text-sm">
                            {brand}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Categories */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Categorías</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {categories.map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox
                            id={`adv-category-${category}`}
                            checked={selectedCategories.includes(category)}
                            onCheckedChange={() =>
                              handleCheckboxChange(category, selectedCategories, setSelectedCategories)
                            }
                          />
                          <label htmlFor={`adv-category-${category}`} className="text-sm">
                            {category}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Subcategories */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Subcategorías</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {subcategories.map((subcategory) => (
                        <div key={subcategory} className="flex items-center space-x-2">
                          <Checkbox
                            id={`subcategory-${subcategory}`}
                            checked={selectedSubcategories.includes(subcategory)}
                            onCheckedChange={() =>
                              handleCheckboxChange(subcategory, selectedSubcategories, setSelectedSubcategories)
                            }
                          />
                          <label htmlFor={`subcategory-${subcategory}`} className="text-sm">
                            {subcategory}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Positions */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Posiciones</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {positions.map((position) => (
                        <div key={position} className="flex items-center space-x-2">
                          <Checkbox
                            id={`position-${position}`}
                            checked={selectedPositions.includes(position)}
                            onCheckedChange={() =>
                              handleCheckboxChange(position, selectedPositions, setSelectedPositions)
                            }
                          />
                          <label htmlFor={`position-${position}`} className="text-sm">
                            {position}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Conditions */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Condiciones</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {conditions.map((condition) => (
                        <div key={condition} className="flex items-center space-x-2">
                          <Checkbox
                            id={`condition-${condition}`}
                            checked={selectedConditions.includes(condition)}
                            onCheckedChange={() =>
                              handleCheckboxChange(condition, selectedConditions, setSelectedConditions)
                            }
                          />
                          <label htmlFor={`condition-${condition}`} className="text-sm">
                            {condition}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Parts */}
                  <div>
                    <label className="text-sm font-medium mb-2 block">Piezas</label>
                    <div className="max-h-40 overflow-y-auto border rounded-md p-2 space-y-1">
                      {parts.map((part) => (
                        <div key={part} className="flex items-center space-x-2">
                          <Checkbox
                            id={`adv-part-${part}`}
                            checked={selectedParts.includes(part)}
                            onCheckedChange={() => handleCheckboxChange(part, selectedParts, setSelectedParts)}
                          />
                          <label htmlFor={`adv-part-${part}`} className="text-sm">
                            {part}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="mt-6 flex justify-between">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm("")
                      setSelectedBrands([])
                      setSelectedCategories([])
                      setSelectedConditions([])
                      setSelectedSubcategories([])
                      setSelectedPositions([])
                      setSelectedParts([])
                      setSelectedModels([])
                      setSelectedVersions([])
                      setSelectedGeographicZone([])
                      setPriceRange({ min: "", max: "" })
                      setYearRange({ min: "", max: "" })
                      setVinSearch("")
                    }}
                    className="border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
                  >
                    Limpiar Filtros
                  </Button>
                  <Button
                    onClick={() => setShowAdvancedModal(false)}
                    className="bg-qualitas-purple hover:bg-qualitas-dark"
                  >
                    Aplicar Filtros
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Technical Specification Modal */}
      {selectedPart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            <Card className="border-2 border-qualitas-purple">
              <CardHeader className="bg-qualitas-light">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl text-qualitas-purple">{selectedPart.name}</CardTitle>
                    <CardDescription>{selectedPart.description}</CardDescription>
                    <Badge className="mt-2 bg-qualitas-purple text-white">ID: {selectedPart.id}</Badge>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedPart(null)}
                    className="border-qualitas-purple text-qualitas-purple hover:bg-white"
                  >
                    ✕
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <Tabs defaultValue="technical" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="technical">Ficha Técnica</TabsTrigger>
                    <TabsTrigger value="pricing">Precio e Inventario</TabsTrigger>
                    <TabsTrigger value="supplier">Proveedor</TabsTrigger>
                  </TabsList>

                  <TabsContent value="technical" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {/* Información General */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center space-x-2">
                            <Package className="h-5 w-5 text-qualitas-purple" />
                            <span>Información General</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Marca:</span>
                            <span className="font-medium">{selectedPart.brand}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Modelo:</span>
                            <span className="font-medium">{selectedPart.model}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Año:</span>
                            <span className="font-medium">{selectedPart.year}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Categoría:</span>
                            <span className="font-medium">{selectedPart.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Subcategoría:</span>
                            <span className="font-medium">{selectedPart.subcategory}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Posición:</span>
                            <span className="font-medium">{selectedPart.position}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">OEM:</span>
                            <span className="font-mono text-sm">{selectedPart.oem}</span>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Especificaciones Físicas */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center space-x-2">
                            <Wrench className="h-5 w-5 text-qualitas-teal" />
                            <span>Especificaciones Físicas</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Peso:</span>
                            <span className="font-medium">{selectedPart.weight} kg</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Dimensiones:</span>
                            <span className="font-medium">{selectedPart.dimensions}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Material:</span>
                            <span className="font-medium">{selectedPart.material}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Condición:</span>
                            <Badge variant="secondary" className="bg-qualitas-light text-qualitas-purple">
                              {selectedPart.condition}
                            </Badge>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Garantía:</span>
                            <span className="font-medium">{selectedPart.warranty}</span>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Especificaciones Técnicas */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center space-x-2">
                            <Zap className="h-5 w-5 text-blue-500" />
                            <span>Especificaciones Técnicas</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {Object.entries(selectedPart.technicalSpecs).length > 0 ? (
                            Object.entries(selectedPart.technicalSpecs).map(([key, value]) => (
                              <div key={key} className="flex justify-between">
                                <span className="text-gray-600 capitalize">{key}:</span>
                                <span className="font-medium">{value}</span>
                              </div>
                            ))
                          ) : (
                            <p className="text-gray-500 text-sm">No hay especificaciones técnicas disponibles</p>
                          )}

                          <div className="mt-4 pt-4 border-t">
                            <h4 className="font-medium mb-2">Compatibilidad:</h4>
                            <div className="flex flex-wrap gap-1">
                              {selectedPart.compatibility.map((comp, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {comp}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="pricing" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Información de Precio */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center space-x-2">
                            <DollarSign className="h-5 w-5 text-qualitas-teal" />
                            <span>Información de Precio</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Precio Actual:</span>
                            <span className="font-bold text-2xl text-qualitas-purple">
                              ${selectedPart.cost.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Estado del Precio:</span>
                            <div
                              className={`flex items-center space-x-1 ${getPriceStatusColor(selectedPart.priceStatus)}`}
                            >
                              {getPriceStatusIcon(selectedPart.priceStatus)}
                              <span className="capitalize">
                                {selectedPart.priceStatus === "normal"
                                  ? "Precio normal"
                                  : selectedPart.priceStatus === "high"
                                    ? "Precio alto"
                                    : "Precio bajo"}
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Última Actualización:</span>
                            <span className="font-medium">{selectedPart.lastUpdated}</span>
                          </div>

                          {/* Historial de Precios Simulado */}
                          <div className="mt-4 pt-4 border-t">
                            <h4 className="font-medium mb-3">Historial de Precios (últimos 6 meses)</h4>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Enero 2024:</span>
                                <span>${(selectedPart.cost * 0.95).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Febrero 2024:</span>
                                <span>${(selectedPart.cost * 0.98).toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Marzo 2024:</span>
                                <span>${selectedPart.cost.toLocaleString()}</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Información de Inventario */}
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-center space-x-2">
                            <Package className="h-5 w-5 text-qualitas-purple" />
                            <span>Inventario y Disponibilidad</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600">Stock Actual:</span>
                            <span className="font-bold text-2xl">{selectedPart.inventory} unidades</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Estado del Stock:</span>
                            <span className={`font-medium ${getInventoryStatus(selectedPart.inventory).color}`}>
                              {getInventoryStatus(selectedPart.inventory).status}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Disponibilidad:</span>
                            <div className="flex items-center space-x-1">
                              {selectedPart.inventory > 0 ? (
                                <CheckCircle className="h-4 w-4 text-green-500" />
                              ) : (
                                <XCircle className="h-4 w-4 text-red-500" />
                              )}
                              <span className="text-sm">{selectedPart.inventory > 0 ? "Disponible" : "Agotado"}</span>
                            </div>
                          </div>

                          {/* Nivel de Stock Visual */}
                          <div className="mt-4 pt-4 border-t">
                            <h4 className="font-medium mb-2">Nivel de Stock</h4>
                            <Progress
                              value={Math.min((selectedPart.inventory / 50) * 100, 100)}
                              className="h-3"
                              indicatorClassName={
                                selectedPart.inventory <= 5
                                  ? "bg-red-500"
                                  : selectedPart.inventory <= 15
                                    ? "bg-yellow-500"
                                    : "bg-green-500"
                              }
                            />
                            <p className="text-xs text-gray-500 mt-1">
                              {selectedPart.inventory <= 5
                                ? "Stock crítico"
                                : selectedPart.inventory <= 15
                                  ? "Stock medio"
                                  : "Stock alto"}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="supplier" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg flex items-center space-x-2">
                          <Building2 className="h-5 w-5 text-qualitas-teal" />
                          <span>Información del Proveedor</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="flex justify-between">
                              <span className="text-gray-600">Proveedor:</span>
                              <span className="font-medium">{selectedPart.supplier}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Rating:</span>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-500" />
                                <span className="font-medium">{selectedPart.supplierRating}/5.0</span>
                              </div>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Tiempo de Entrega:</span>
                              <span className="font-medium">2-3 días hábiles</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-600">Método de Envío:</span>
                              <span className="font-medium">Paquetería especializada</span>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <Button className="w-full bg-qualitas-purple hover:bg-qualitas-dark">
                              Solicitar Cotización
                            </Button>
                            <Button
                              variant="outline"
                              className="w-full border-qualitas-teal text-qualitas-teal hover:bg-qualitas-light"
                            >
                              Contactar Proveedor
                            </Button>
                            <Button variant="outline" className="w-full">
                              Ver Más Productos
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>

                {/* Piezas Similares */}
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <Search className="h-5 w-5 text-qualitas-purple" />
                      <span>Piezas Similares</span>
                    </CardTitle>
                    <CardDescription>Refacciones con características similares</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {getSimilarParts(selectedPart).map((similarPart) => (
                        <Card key={similarPart.id} className="border hover:shadow-md transition-shadow cursor-pointer">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-medium text-sm">{similarPart.name}</h4>
                              <Badge variant="outline" className="text-xs">
                                {similarPart.similarity}% similar
                              </Badge>
                            </div>
                            <p className="text-xs text-gray-600 mb-2">{similarPart.description}</p>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm font-medium">
                                {similarPart.brand} {similarPart.model}
                              </span>
                              <span className="text-sm font-bold text-qualitas-purple">
                                ${similarPart.cost.toLocaleString()}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-xs text-gray-500">{similarPart.supplier}</span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedPart(similarPart)}
                                className="text-xs border-qualitas-purple text-qualitas-purple hover:bg-qualitas-light"
                              >
                                Ver Detalles
                              </Button>
                            </div>

                            {/* Barra de Similitud */}
                            <div className="mt-3">
                              <div className="flex justify-between text-xs mb-1">
                                <span>Similitud</span>
                                <span>{similarPart.similarity}%</span>
                              </div>
                              <Progress
                                value={similarPart.similarity}
                                className="h-2"
                                indicatorClassName="bg-qualitas-purple"
                              />
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
