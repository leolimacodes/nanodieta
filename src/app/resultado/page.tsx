'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Calculator, 
  Target, 
  TrendingUp, 
  Apple, 
  Heart, 
  Activity,
  ChevronLeft,
  CheckCircle
} from 'lucide-react'

interface NutritionResult {
  tmb: number
  get: number
  targetCalories: number
  imc: number
  imcClassification: string
  bodyFatPercentage: number
  macroDistribution: {
    carbs: {
      percentage: number
      calories: number
      grams: number
    }
    proteins: {
      percentage: number
      calories: number
      grams: number
    }
    fats: {
      percentage: number
      calories: number
      grams: number
    }
  }
}

interface MealPlan {
  meals: {
    name: string
    foods: {
      category: string
      items: {
        name: string
        quantity: string
        calories: number
      }[]
    }[]
  }[]
}

interface QuizData {
  gender: string
  weight: number
  height: number
  age: number
  activityFactor: number
  objective: string
  isVegetarian: boolean
  biotype?: string
  proteins: string[]
  carbs: string[]
  vegetables: string[]
  greens: string[]
  fruits: string[]
  dairy: string[]
  fats: string[]
  drinks: string[]
  mealsPerDay: number
  description: string
}

export default function ResultadoPage() {
  const searchParams = useSearchParams()
  const [result, setResult] = useState<NutritionResult | null>(null)
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null)
  const [quizData, setQuizData] = useState<QuizData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const generateMealPlan = (quizData: QuizData, nutritionResult?: NutritionResult): MealPlan => {
    const { mealsPerDay, proteins, carbs, vegetables, greens, fruits, dairy, fats } = quizData
    
    const mealNames = mealsPerDay === 2 ? ['Café da Manhã', 'Jantar'] :
                     mealsPerDay === 3 ? ['Café da Manhã', 'Almoço', 'Jantar'] :
                     mealsPerDay === 4 ? ['Café da Manhã', 'Almoço', 'Lanche da Tarde', 'Jantar'] :
                     mealsPerDay === 5 ? ['Café da Manhã', 'Lanche 1', 'Almoço', 'Lanche 2', 'Jantar'] :
                     ['Café da Manhã', 'Lanche 1', 'Almoço', 'Lanche 2', 'Lanche 3', 'Jantar']

    // Função para calcular porções baseadas nas necessidades calóricas
    const calculatePortions = (foodName: string, category: string): { name: string; quantity: string; calories: number } => {
      // Valores nutricionais médios por 100g (baseados nos dados do seed)
      const nutritionData: { [key: string]: { [food: string]: { calories: number; carbs: number; proteins: number; fats: number } } } = {
        proteins: {
          'Peito de frango grelhado': { calories: 165, carbs: 0, proteins: 31, fats: 3.6 },
          'Ovo cozido': { calories: 155, carbs: 1.1, proteins: 13, fats: 11 },
          'Carne bovina magra': { calories: 150, carbs: 0, proteins: 31.1, fats: 6.67 },
          'Peixe grelhado': { calories: 150, carbs: 0, proteins: 22.6, fats: 1.18 }
        },
        carbs: {
          'Arroz branco cozido': { calories: 130, carbs: 28, proteins: 2.7, fats: 0.3 },
          'Macarrão molho vermelho': { calories: 131, carbs: 25, proteins: 4.3, fats: 0.9 },
          'Batata cozida/assada': { calories: 77, carbs: 17.9, proteins: 2.0, fats: 0.1 },
          'Batata doce cozida/assada': { calories: 76, carbs: 17.7, proteins: 1.4, fats: 0.1 }
        },
        vegetables: {
          'Cenoura': { calories: 41, carbs: 9.58, proteins: 0.93, fats: 0.24 },
          'Abobrinha': { calories: 17, carbs: 3.11, proteins: 1.21, fats: 0.32 },
          'Brócolis': { calories: 34, carbs: 6.64, proteins: 2.82, fats: 0.37 },
          'Tomate': { calories: 18, carbs: 3.89, proteins: 0.88, fats: 0.20 }
        },
        fruits: {
          'Banana': { calories: 89, carbs: 22.8, proteins: 1.1, fats: 0.3 },
          'Maçã': { calories: 52, carbs: 13.8, proteins: 0.3, fats: 0.2 },
          'Laranja': { calories: 47, carbs: 11.7, proteins: 0.9, fats: 0.1 }
        },
        dairy: {
          'Leite desnatado': { calories: 42, carbs: 4.9, proteins: 3.4, fats: 0.1 },
          'Iogurte natural': { calories: 61, carbs: 4.7, proteins: 3.5, fats: 3.3 },
          'Queijo branco': { calories: 74, carbs: 2.9, proteins: 11, fats: 1.0 }
        },
        fats: {
          'Azeite de oliva': { calories: 884, carbs: 0, proteins: 0, fats: 100 },
          'Castanha do Pará': { calories: 656, carbs: 12, proteins: 14, fats: 67 },
          'Abacate': { calories: 160, carbs: 8.5, proteins: 2.0, fats: 14.7 }
        }
      }

      // Buscar dados nutricionais ou usar valores padrão
      const foodData = nutritionData[category]?.[foodName] || { calories: 100, carbs: 15, proteins: 5, fats: 3 }
      
      // Calcular porção baseada nas necessidades (aproximadamente 150-200 calorias por item)
      const targetCalories = category === 'fats' ? 100 : 150
      const portionSize = Math.round((targetCalories / foodData.calories) * 100)
      
      let quantity = ''
      if (category === 'fats' && foodName.includes('Azeite')) {
        quantity = `${Math.round(portionSize / 10)}ml`
      } else if (category === 'dairy' && foodName.includes('Leite')) {
        quantity = `${Math.round(portionSize * 2)}ml`
      } else if (foodName.includes('Ovo')) {
        quantity = `${Math.max(1, Math.round(portionSize / 50))} unidade(s)`
      } else {
        quantity = `${portionSize}g`
      }

      return {
        name: foodName,
        quantity,
        calories: Math.round((portionSize / 100) * foodData.calories)
      }
    }

    const distributeFoods = (foods: string[], meals: number, category: string) => {
      const result: { name: string; quantity: string; calories: number }[][] = Array(meals).fill(null).map(() => [])
      foods.forEach((food, index) => {
        result[index % meals].push(calculatePortions(food, category))
      })
      return result
    }

    const proteinMeals = distributeFoods(proteins, mealsPerDay, 'proteins')
    const carbMeals = distributeFoods(carbs, mealsPerDay, 'carbs')
    const vegetableMeals = distributeFoods(vegetables, mealsPerDay, 'vegetables')
    const fruitMeals = distributeFoods(fruits, mealsPerDay, 'fruits')
    const dairyMeals = distributeFoods(dairy, mealsPerDay, 'dairy')
    const fatMeals = distributeFoods(fats, mealsPerDay, 'fats')

    const meals = mealNames.map((name, index) => {
      const foods: {
        category: string
        items: {
          name: string
          quantity: string
          calories: number
        }[]
      }[] = []
      
      if (proteinMeals[index].length > 0) {
        foods.push({
          category: 'Proteínas',
          items: proteinMeals[index]
        })
      }
      
      if (carbMeals[index].length > 0) {
        foods.push({
          category: 'Carboidratos',
          items: carbMeals[index]
        })
      }
      
      if (vegetableMeals[index].length > 0) {
        foods.push({
          category: 'Vegetais',
          items: vegetableMeals[index]
        })
      }
      
      if (index === 0 && fruitMeals[index].length > 0) { // Frutas mainly in breakfast
        foods.push({
          category: 'Frutas',
          items: fruitMeals[index]
        })
      }
      
      if (dairyMeals[index].length > 0) {
        foods.push({
          category: 'Laticínios',
          items: dairyMeals[index]
        })
      }
      
      if (fatMeals[index].length > 0) {
        foods.push({
          category: 'Gorduras',
          items: fatMeals[index]
        })
      }
      
      if (index < mealsPerDay - 1 && greens.length > 0) { // Greens for lunch and dinner
        foods.push({
          category: 'Folhas Verdes',
          items: greens.slice(0, 2).map(green => ({
            name: green,
            quantity: '50g',
            calories: 10
          }))
        })
      }

      return { name, foods }
    })

    return { meals }
  }

  useEffect(() => {
    // Tentar obter dados do sessionStorage primeiro
    const storedData = sessionStorage.getItem('quizData')
    
    if (storedData) {
      try {
        const parsedData = JSON.parse(storedData)
        const data: QuizData = {
          gender: parsedData.gender || '',
          weight: parseFloat(parsedData.weight || '0'),
          height: parseFloat(parsedData.height || '0'),
          age: parseInt(parsedData.age || '0'),
          activityFactor: parseFloat(parsedData.activityFactor || '0'),
          objective: parsedData.objective || '',
          isVegetarian: parsedData.isVegetarian === 'true',
          biotype: parsedData.biotype || undefined,
          proteins: (parsedData.proteins || '').split(',').filter((p: string) => p.trim()),
          carbs: (parsedData.carbs || '').split(',').filter((c: string) => c.trim()),
          vegetables: (parsedData.vegetables || '').split(',').filter((v: string) => v.trim()),
          greens: (parsedData.greens || '').split(',').filter((g: string) => g.trim()),
          fruits: (parsedData.fruits || '').split(',').filter((f: string) => f.trim()),
          dairy: (parsedData.dairy || '').split(',').filter((d: string) => d.trim()),
          fats: (parsedData.fats || '').split(',').filter((f: string) => f.trim()),
          drinks: (parsedData.drinks || '').split(',').filter((d: string) => d.trim()),
          mealsPerDay: parseInt(parsedData.mealsPerDay || '4'),
          description: parsedData.description || ''
        }
        
        setQuizData(data)

        const calculateNutrition = async () => {
          try {
            setLoading(true)
            const response = await fetch('/api/calculate', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(data),
            })

            if (!response.ok) {
              throw new Error('Failed to calculate nutrition')
            }

            const nutritionResult = await response.json()
            setResult(nutritionResult)
            
            // Generate meal plan
            const plan = generateMealPlan(data, nutritionResult)
            setMealPlan(plan)
          } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred')
          } finally {
            setLoading(false)
          }
        }

        if (data.gender && data.weight && data.height && data.age) {
          calculateNutrition()
        } else {
          setError('Missing required parameters')
          setLoading(false)
        }
      } catch (err) {
        setError('Failed to parse quiz data')
        setLoading(false)
      }
    } else {
      setError('No quiz data found')
      setLoading(false)
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Calculando seu plano nutricional...</p>
        </div>
      </div>
    )
  }

  if (error || !result) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle className="text-red-600">Erro</CardTitle>
            <CardDescription>
              {error === 'No quiz data found' ? 
                'Nenhum dado do quiz encontrado. Por favor, complete o quiz primeiro.' :
                error || 'Ocorreu um erro ao calcular seu plano nutricional.'
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={() => {
                sessionStorage.removeItem('quizData')
                window.location.href = '/'
              }} 
              className="w-full"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Recomeçar Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const getIMCColor = (imc: number) => {
    if (imc < 18.5) return 'text-blue-600'
    if (imc < 25) return 'text-green-600'
    if (imc < 30) return 'text-yellow-600'
    return 'text-red-600'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Button 
            variant="outline" 
            onClick={() => {
              sessionStorage.removeItem('quizData')
              window.location.href = '/'
            }}
            className="mb-4"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Voltar ao Quiz
          </Button>
          
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Seu Plano Nutricional Personalizado
            </h1>
            <p className="text-xl text-gray-600">
              Baseado em suas características e objetivos
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa Metabólica Basal</CardTitle>
              <Calculator className="h-4 w-4 text-muted-foreground ml-auto" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{result.tmb} kcal</div>
              <p className="text-xs text-muted-foreground">
                Calorias em repouso
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gasto Energético Total</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground ml-auto" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{result.get} kcal</div>
              <p className="text-xs text-muted-foreground">
                Com atividade física
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Calorias Diárias</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground ml-auto" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{result.targetCalories} kcal</div>
              <p className="text-xs text-muted-foreground">
                Para seu objetivo
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="w-5 h-5 mr-2" />
                Índice de Massa Corporal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg">IMC:</span>
                  <span className={`text-2xl font-bold ${getIMCColor(result.imc)}`}>
                    {result.imc}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Classificação:</span>
                  <Badge variant="outline" className={getIMCColor(result.imc)}>
                    {result.imcClassification}
                  </Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">% Gordura:</span>
                  <span className="text-lg font-semibold">
                    {result.bodyFatPercentage}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Apple className="w-5 h-5 mr-2" />
                Distribuição de Macronutrientes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Carboidratos</span>
                    <span className="text-sm text-gray-600">
                      {result.macroDistribution.carbs.grams}g ({result.macroDistribution.carbs.percentage}%)
                    </span>
                  </div>
                  <Progress value={result.macroDistribution.carbs.percentage} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Proteínas</span>
                    <span className="text-sm text-gray-600">
                      {result.macroDistribution.proteins.grams}g ({result.macroDistribution.proteins.percentage}%)
                    </span>
                  </div>
                  <Progress value={result.macroDistribution.proteins.percentage} className="h-2" />
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium">Gorduras</span>
                    <span className="text-sm text-gray-600">
                      {result.macroDistribution.fats.grams}g ({result.macroDistribution.fats.percentage}%)
                    </span>
                  </div>
                  <Progress value={result.macroDistribution.fats.percentage} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="plano" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="plano">Plano Alimentar</TabsTrigger>
            <TabsTrigger value="dicas">Dicas Personalizadas</TabsTrigger>
            <TabsTrigger value="plus">Plano Plus</TabsTrigger>
          </TabsList>
          
          <TabsContent value="plano" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Seu Plano Alimentar Personalizado</CardTitle>
                <CardDescription>
                  Distribuição das refeições baseada nas suas preferências ({quizData?.mealsPerDay || 4} refeições ao dia)
                </CardDescription>
              </CardHeader>
              <CardContent>
                {mealPlan ? (
                  <div className="space-y-6">
                    {mealPlan.meals.map((meal, mealIndex) => (
                      <div key={mealIndex} className="border rounded-lg p-4 bg-gray-50">
                        <h3 className="text-lg font-semibold mb-3 text-green-700">{meal.name}</h3>
                        {meal.foods.length > 0 ? (
                          <div className="space-y-3">
                            {meal.foods.map((foodGroup, groupIndex) => (
                              <div key={groupIndex}>
                                <h4 className="font-medium text-gray-700 mb-1">{foodGroup.category}:</h4>
                                <div className="flex flex-wrap gap-2">
                                  {foodGroup.items.map((item, itemIndex) => (
                                    <div key={itemIndex} className="bg-white px-3 py-2 rounded-lg text-sm border flex justify-between items-center">
                                      <span className="font-medium">{item.name}</span>
                                      <div className="text-right">
                                        <div className="text-green-600 font-semibold">{item.quantity}</div>
                                        <div className="text-gray-500 text-xs">{item.calories} kcal</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-gray-500 italic">Nenhum alimento selecionado para esta refeição</p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600">Gerando seu plano alimentar...</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="dicas" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Dicas Personalizadas</CardTitle>
                <CardDescription>
                  Recomendações baseadas no seu perfil
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {quizData?.description === 'ansioso' && (
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h4 className="font-semibold text-blue-700">Ansiedade</h4>
                      <p className="text-sm text-gray-600">
                        Técnicas de respiração e meditação podem ajudar. Evite cafeína em excesso e mantenha horários regulares para as refeições.
                      </p>
                    </div>
                  )}
                  
                  {quizData?.description === 'doce' && (
                    <div className="border-l-4 border-orange-500 pl-4">
                      <h4 className="font-semibold text-orange-700">Vontade de Doces</h4>
                      <p className="text-sm text-gray-600">
                        Aumente o consumo de proteínas para aumentar a saciedade. Experimente frutas como sobremesa e tenha sempre opções saudáveis à mão.
                      </p>
                    </div>
                  )}
                  
                  {quizData?.description === 'fome' && (
                    <div className="border-l-4 border-green-500 pl-4">
                      <h4 className="font-semibold text-green-700">Fome Excessiva</h4>
                      <p className="text-sm text-gray-600">
                        Priorize alimentos ricos em fibras e proteínas. Beba bastante água e faça refeições menores e mais frequentes.
                      </p>
                    </div>
                  )}
                  
                  {quizData?.description === 'cansado' && (
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-semibold text-purple-700">Cansaço Matinal</h4>
                      <p className="text-sm text-gray-600">
                        Invista em um café da manhã rico em proteínas e carboidratos complexos. Evite telas antes de dormir e mantenha uma rotina regular.
                      </p>
                    </div>
                  )}
                  
                  {quizData?.description === 'beliscando' && (
                    <div className="border-l-4 border-red-500 pl-4">
                      <h4 className="font-semibold text-red-700">Beliscar</h4>
                      <p className="text-sm text-gray-600">
                        Planeje seus lanches com antecedência. Tenha sempre opções saudáveis disponíveis e evite comprar alimentos industrializados.
                      </p>
                    </div>
                  )}
                  
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-semibold text-blue-700">Hidratação</h4>
                    <p className="text-sm text-gray-600">
                      Beba pelo menos 2 litros de água por dia para manter seu metabolismo funcionando bem.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-semibold text-green-700">Refeições</h4>
                    <p className="text-sm text-gray-600">
                      Faça refeições regulares para manter seus níveis de energia estáveis.
                    </p>
                  </div>
                  
                  <div className="border-l-4 border-orange-500 pl-4">
                    <h4 className="font-semibold text-orange-700">Atividade Física</h4>
                    <p className="text-sm text-gray-600">
                      Combine seu plano alimentar com exercícios regulares para melhores resultados.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="plus" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Benefícios do Plano Plus</CardTitle>
                <CardDescription>
                  Desbloqueie recursos exclusivos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Mais opções de alimentos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Ciclo de carboidratos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Dieta Low Carb</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>E-book de receitas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span>Grupo exclusivo no WhatsApp</span>
                  </div>
                  
                  <Button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                    Assinar Plano Plus
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}