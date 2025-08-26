"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulación de login
    try {
      // En un caso real, aquí iría la llamada a la API de autenticación
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Credenciales de prueba
      if (email === "demo@qualitas.com" && password === "password") {
        // Guardar token o estado de sesión
        localStorage.setItem("isLoggedIn", "true")
        router.push("/dashboard")
      } else {
        setError("Credenciales incorrectas. Intente nuevamente.")
      }
    } catch (err) {
      setError("Error al iniciar sesión. Por favor intente más tarde.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-qualitas-light">
      <div className="w-full max-w-md px-4">
        <div className="flex justify-center mb-8">
          <img src="/qualitas-logo.png" alt="Quálitas Logo" className="h-24" />
        </div>

        <Card className="border-qualitas-purple border-t-4">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-qualitas-purple">Iniciar Sesión</CardTitle>
            <CardDescription className="text-center">Plataforma de Homologación de Refacciones</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin}>
              {error && (
                <Alert variant="destructive" className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Correo electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="correo@qualitas.com.mx"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Contraseña</Label>
                    <a href="#" className="text-xs text-qualitas-teal hover:underline">
                      ¿Olvidó su contraseña?
                    </a>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" />
                  <label
                    htmlFor="remember"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Recordar sesión
                  </label>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full mt-6 bg-qualitas-purple hover:bg-qualitas-dark"
                disabled={isLoading}
              >
                {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center">
            <p className="text-xs text-gray-500">
              © {new Date().getFullYear()} Quálitas Compañía de Seguros. Todos los derechos reservados.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
