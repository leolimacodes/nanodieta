'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  User, 
  Target, 
  TrendingUp, 
  Calendar,
  Settings,
  LogOut,
  Apple,
  Heart,
  Activity,
  Star
} from 'lucide-react'

export default function DashboardPage() {
  const [userData, setUserData] = useState({
    name: 'João Silva',
    plan: 'basic',
    joinDate: '2024-01-15',
    weight: 75,
    height: 175,
    age: 30,
    objective: 'emagrecer'
  })

  const [stats, setStats] = useState({
    currentWeight: 73,
    targetWeight: 70,
    daysInPlan: 15,
    mealsCompleted: 42
  })

  const weightLossProgress = ((userData.weight - stats.currentWeight) / (userData.weight - stats.targetWeight)) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Apple className="w-8 h-8 text-green-600 mr-3" />
              <h1 className="text-xl font-bold text-gray-900">NutriPlan</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant={userData.plan === 'plus' ? 'default' : 'secondary'}>
                {userData.plan === 'plus' ? 'Plano Plus' : 'Plano Básico'}
              </Badge>
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium">{userData.name}</span>
              </div>
              <Button variant="outline" size="sm">
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Bem-vindo de volta, {userData.name}!
          </h2>
          <p className="text-gray-600">
            Aqui está seu progresso e plano nutricional personalizado
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Peso Atual</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground ml-auto" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.currentWeight} kg</div>
              <p className="text-xs text-muted-foreground">
                Meta: {stats.targetWeight} kg
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Progresso</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground ml-auto" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(weightLossProgress)}%</div>
              <Progress value={weightLossProgress} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Dias no Plano</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground ml-auto" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.daysInPlan}</div>
              <p className="text-xs text-muted-foreground">
                Desde {new Date(userData.joinDate).toLocaleDateString('pt-BR')}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Refeições</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground ml-auto" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.mealsCompleted}</div>
              <p className="text-xs text-muted-foreground">
                Concluídas este mês
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="plano" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="plano">Meu Plano</TabsTrigger>
            <TabsTrigger value="progresso">Progresso</TabsTrigger>
            <TabsTrigger value="dicas">Dicas</TabsTrigger>
            <TabsTrigger value="config">Configurações</TabsTrigger>
          </TabsList>
          
          <TabsContent value="plano" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Seu Plano Nutricional</CardTitle>
                <CardDescription>
                  Plano personalizado baseado no seu objetivo de {userData.objective}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Macronutrientes Diários</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="text-center p-4 bg-blue-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">200g</div>
                        <div className="text-sm text-gray-600">Carboidratos</div>
                      </div>
                      <div className="text-center p-4 bg-green-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">120g</div>
                        <div className="text-sm text-gray-600">Proteínas</div>
                      </div>
                      <div className="text-center p-4 bg-orange-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">55g</div>
                        <div className="text-sm text-gray-600">Gorduras</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Refeições de Hoje</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200 cursor-pointer hover:shadow-md transition-all">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-green-500 rounded-full mr-4"></div>
                          <div>
                            <div className="font-medium text-green-800">Café da Manhã</div>
                            <div className="text-sm text-green-600">Ovos + Pão integral + Fruta</div>
                          </div>
                        </div>
                        <Badge className="bg-green-500 text-white">450 kcal</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200 cursor-pointer hover:shadow-md transition-all">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-blue-500 rounded-full mr-4"></div>
                          <div>
                            <div className="font-medium text-blue-800">Almoço</div>
                            <div className="text-sm text-blue-600">Frango + Arroz + Salada</div>
                          </div>
                        </div>
                        <Badge className="bg-blue-500 text-white">550 kcal</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg border border-orange-200 cursor-pointer hover:shadow-md transition-all">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-orange-500 rounded-full mr-4"></div>
                          <div>
                            <div className="font-medium text-orange-800">Lanche da Tarde</div>
                            <div className="text-sm text-orange-600">Iogurte + Castanhas</div>
                          </div>
                        </div>
                        <Badge className="bg-orange-500 text-white">200 kcal</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg border border-purple-200 cursor-pointer hover:shadow-md transition-all">
                        <div className="flex items-center">
                          <div className="w-3 h-3 bg-purple-500 rounded-full mr-4"></div>
                          <div>
                            <div className="font-medium text-purple-800">Jantar</div>
                            <div className="text-sm text-purple-600">Salmão + Batata doce + Legumes</div>
                          </div>
                        </div>
                        <Badge className="bg-purple-500 text-white">500 kcal</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="progresso" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Seu Progresso</CardTitle>
                <CardDescription>
                  Acompanhe sua evolução ao longo do tempo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <TrendingUp className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Gráfico de Progresso</h3>
                  <p className="text-gray-600 mb-4">
                    Visualize sua evolução de peso e medidas
                  </p>
                  <div className="bg-gray-100 rounded-lg p-8">
                    <p className="text-gray-500">Gráfico em desenvolvimento...</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="dicas" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Dicas Personalizadas</CardTitle>
                <CardDescription>
                  Recomendações baseadas no seu perfil e objetivo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-blue-700">Hidratação</h4>
                    <p className="text-sm text-gray-600">
                      Beba pelo menos 2.5 litros de água por dia. Seu peso atual exige maior hidratação para otimizar o metabolismo.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-green-700">Proteína</h4>
                    <p className="text-sm text-gray-600">
                      Consuma proteína em todas as refeições para manter a saciedade e preservar massa muscular durante a perda de peso.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-orange-700">Sono</h4>
                    <p className="text-sm text-gray-600">
                      Durma de 7-8 horas por noite. A falta de sono pode aumentar o cortisol e dificultar a perda de peso.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-semibold text-purple-700">Atividade Física</h4>
                    <p className="text-sm text-gray-600">
                      Combine exercícios aeróbicos 3x por semana com musculação 2x por semana para melhores resultados.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="config" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Configurações</CardTitle>
                <CardDescription>
                  Gerencie seu perfil e preferências
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Informações Pessoais</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                        <input 
                          type="text" 
                          value={userData.name}
                          className="w-full p-2 border rounded-md"
                          readOnly
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input 
                          type="email" 
                          value="joao.silva@email.com"
                          className="w-full p-2 border rounded-md"
                          readOnly
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Metas</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Peso Atual</label>
                        <input 
                          type="number" 
                          value={stats.currentWeight}
                          className="w-full p-2 border rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Peso Meta</label>
                        <input 
                          type="number" 
                          value={stats.targetWeight}
                          className="w-full p-2 border rounded-md"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Objetivo</label>
                        <select className="w-full p-2 border rounded-md">
                          <option value="emagrecer">Emagrecer</option>
                          <option value="manter">Manter peso</option>
                          <option value="ganhar">Ganhar peso</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Plano Atual</h3>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="font-medium">Plano Básico</div>
                          <div className="text-sm text-gray-600">Acesso a planos básicos e calculadora</div>
                        </div>
                        <Badge variant="secondary">Ativo</Badge>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                        <Star className="w-4 h-4 mr-2" />
                        Fazer Upgrade para Plano Plus
                      </Button>
                    </div>
                  </div>

                  <div className="flex justify-end space-x-4">
                    <Button variant="outline">Cancelar</Button>
                    <Button>Salvar Alterações</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}