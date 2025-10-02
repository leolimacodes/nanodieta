'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

import { Progress } from '@/components/ui/progress'
import { ChevronRight } from 'lucide-react'

interface QuizData {
  gender?: string
  activityFactor?: number
  description?: string
  proteins?: string[]
  carbs?: string[]
  vegetables?: string[]
  greens?: string[]
  fruits?: string[]
  dairy?: string[]
  fats?: string[]
  drinks?: string[]
  mealsPerDay?: number
  weight?: number
  height?: number
  age?: number
  objective?: string
  isVegetarian?: boolean
}

// Componente de Card Premium para Alimentos
const FoodCard = ({ 
  item, 
  isSelected, 
  onClick, 
  isPremium = false,
  disabled = false 
}: {
  item: string
  isSelected: boolean
  onClick: () => void
  isPremium?: boolean
  disabled?: boolean
}) => {
  return (
    <div 
      onClick={disabled ? () => alert('Para acessar esta opção, você precisa assinar o Plano Plus!') : onClick}
      className={`
        relative group cursor-pointer transition-all duration-300 ease-in-out
        ${isSelected 
          ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-400 shadow-lg transform scale-105' 
          : 'bg-white border border-gray-200 hover:border-gray-300 hover:shadow-md'
        }
        ${disabled ? 'opacity-75' : ''}
        rounded-xl p-4 min-h-[80px] flex flex-col items-center justify-center text-center
      `}
    >
      <span className={`
        font-medium text-sm leading-tight
        ${isSelected ? 'text-green-800' : 'text-gray-700'}
      `}>
        {item}
      </span>
      
      {isPremium && (
        <div className="absolute top-2 right-2 bg-gradient-to-r from-orange-400 to-orange-500 px-2 py-1 rounded-full text-xs text-white font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Plus
        </div>
      )}
      
      {isSelected && (
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center">
          <ChevronRight className="w-3 h-3 text-white rotate-90" />
        </div>
      )}
    </div>
  )
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0)
  const [quizData, setQuizData] = useState<QuizData>({})
  const [isVegetarian, setIsVegetarian] = useState(false)

  // Limpar sessionStorage ao iniciar o quiz
  useEffect(() => {
    sessionStorage.removeItem('quizData')
  }, [])

  const totalSteps = 14
  const progress = (currentStep / totalSteps) * 100

  const updateQuizData = (key: keyof QuizData, value: any) => {
    setQuizData(prev => ({ ...prev, [key]: value }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else if (currentStep === totalSteps) {
      // Redirecionar para página de resultados usando POST
      const formData = {
        gender: quizData.gender || '',
        activityFactor: (quizData.activityFactor || 0).toString(),
        description: quizData.description || '',
        weight: (quizData.weight || 0).toString(),
        height: (quizData.height || 0).toString(),
        age: (quizData.age || 0).toString(),
        objective: quizData.objective || '',
        isVegetarian: isVegetarian.toString(),
        proteins: (quizData.proteins || []).join(','),
        carbs: (quizData.carbs || []).join(','),
        vegetables: (quizData.vegetables || []).join(','),
        greens: (quizData.greens || []).join(','),
        fruits: (quizData.fruits || []).join(','),
        dairy: (quizData.dairy || []).join(','),
        fats: (quizData.fats || []).join(','),
        drinks: (quizData.drinks || []).join(','),
        mealsPerDay: (quizData.mealsPerDay || 4).toString()
      }
      
      // Salvar dados no sessionStorage e redirecionar
      sessionStorage.setItem('quizData', JSON.stringify(formData))
      window.location.href = '/resultado'
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="text-center space-y-6">

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Seu Plano Nutricional Personalizado
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
              Descubra a dieta perfeita para você com base em suas características e objetivos
            </p>
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800">Qual o seu sexo?</h2>
              <div className="flex justify-center space-x-8">
                <div 
                  className={`text-center border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${
                    quizData.gender === 'masculino' 
                      ? 'border-blue-500 bg-blue-50 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => updateQuizData('gender', 'masculino')}
                >
                  <div className="text-6xl mb-2">♂️</div>
                  <div className="font-semibold">Masculino</div>
                </div>
                <div 
                  className={`text-center border-2 rounded-lg p-6 cursor-pointer transition-all duration-200 ${
                    quizData.gender === 'feminino' 
                      ? 'border-blue-500 bg-blue-50 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => updateQuizData('gender', 'feminino')}
                >
                  <div className="text-6xl mb-2">♀️</div>
                  <div className="font-semibold">Feminino</div>
                </div>
              </div>
            </div>
          </div>
        )

      case 1:
        return (
          <div className="text-center space-y-6">
            <span className="text-6xl mx-auto mb-4 block">🏃‍♂️</span>
            <h2 className="text-3xl font-bold text-gray-900">Qual seu nível de atividade física?</h2>
            <p className="text-gray-600">Seja honesto para obtermos os melhores resultados</p>
            <div className="space-y-4 text-left max-w-2xl mx-auto">
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.activityFactor === 1.2 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('activityFactor', 1.2)}
              >
                <div className="font-semibold">Sedentário</div>
                <div className="text-sm text-gray-600">Pouco ou nenhum exercício</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.activityFactor === 1.375 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('activityFactor', 1.375)}
              >
                <div className="font-semibold">Levemente ativo</div>
                <div className="text-sm text-gray-600">Exercício leve 1-3 dias/semana</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.activityFactor === 1.55 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('activityFactor', 1.55)}
              >
                <div className="font-semibold">Moderadamente ativo</div>
                <div className="text-sm text-gray-600">Exercício moderado 3-5 dias/semana</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.activityFactor === 1.725 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('activityFactor', 1.725)}
              >
                <div className="font-semibold">Muito ativo</div>
                <div className="text-sm text-gray-600">Exercício intenso 6-7 dias/semana</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.activityFactor === 1.9 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('activityFactor', 1.9)}
              >
                <div className="font-semibold">Extremamente ativo</div>
                <div className="text-sm text-gray-600">Exercício muito intenso ou trabalho físico pesado</div>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Como você se descreveria melhor?</h2>
            <p className="text-gray-600">Isso nos ajudará a entender melhor suas necessidades</p>
            <div className="space-y-4 text-left max-w-2xl mx-auto">
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.description === 'ansioso' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('description', 'ansioso')}
              >
                <div className="font-semibold">Ansioso</div>
                <div className="text-sm text-gray-600">Sou uma pessoa muito ansiosa(a)</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.description === 'doce' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('description', 'doce')}
              >
                <div className="font-semibold">Viciado em doce</div>
                <div className="text-sm text-gray-600">Como doce todos os dias</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.description === 'fome' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('description', 'fome')}
              >
                <div className="font-semibold">Sempre com fome</div>
                <div className="text-sm text-gray-600">Sinto muita fome ao longo do dia</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.description === 'cansado' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('description', 'cansado')}
              >
                <div className="font-semibold">Sempre cansado</div>
                <div className="text-sm text-gray-600">Costumo acordar cansado(a)</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.description === 'beliscando' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('description', 'beliscando')}
              >
                <div className="font-semibold">Sempre beliscando</div>
                <div className="text-sm text-gray-600">Fico beliscando de tudo errado ao longo do dia</div>
              </div>
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.description === 'nenhuma' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('description', 'nenhuma')}
              >
                <div className="font-semibold">Nenhuma das anteriores</div>
                <div className="text-sm text-gray-600">Nenhuma das opções acima</div>
              </div>
            </div>
          </div>
        )

      case 3:

        
        return (
          <div className="text-center space-y-8">
            
            {!isVegetarian && (
              <div className="mb-8">
                <Button
                  variant="outline"
                  onClick={() => setIsVegetarian(true)}
                  className="bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-300 hover:border-green-400 hover:bg-gradient-to-r hover:from-green-100 hover:to-emerald-100 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                >
                  🌱 Sou Vegetariano
                </Button>
              </div>
            )}
            
            {isVegetarian ? (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-green-700 mb-6">Proteínas Vegetais</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {['Soja cozida', 'Feijão carioca cozido', 'Lentilha cozida', 'Grão-de-bico cozido', 'Tofu', 'Tempeh'].map((protein) => (
                    <FoodCard
                      key={protein}
                      item={protein}

                      isSelected={quizData.proteins?.includes(protein) || false}
                      onClick={() => {
                        const proteins = quizData.proteins || []
                        if (proteins.includes(protein)) {
                          updateQuizData('proteins', proteins.filter(p => p !== protein))
                        } else {
                          updateQuizData('proteins', [...proteins, protein])
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-6">Opções Básicas</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {['Peito de frango grelhado', 'Patinho refogado', 'Alcatra grelhada', 'Tilápia grelhada'].map((protein) => (
                      <FoodCard
                        key={protein}
                        item={protein}
  
                        isSelected={quizData.proteins?.includes(protein) || false}
                        onClick={() => {
                          const proteins = quizData.proteins || []
                          if (proteins.includes(protein)) {
                            updateQuizData('proteins', proteins.filter(p => p !== protein))
                          } else {
                            updateQuizData('proteins', [...proteins, protein])
                          }
                        }}
                      />
                    ))}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="text-center">
                    <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent mb-2">
                      Opções Premium
                    </h3>
                    <p className="text-sm text-gray-500">Disponível no Plano Plus</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                    {['Acém refogado', 'Músculo bovino cozido', 'Salmão grelhado', 'Sobrecoxa de frango'].map((protein) => (
                      <FoodCard
                        key={protein}
                        item={protein}
                        
                        isSelected={false}
                        onClick={() => {}}
                        isPremium={true}
                        disabled={true}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )

      case 4:

        
        return (
          <div className="text-center space-y-8">
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Opções Básicas</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {['Arroz branco cozido', 'Macarrão molho vermelho', 'Batata cozida/assada', 'Batata doce cozida/assada'].map((carb) => (
                    <FoodCard
                      key={carb}
                      item={carb}

                      isSelected={quizData.carbs?.includes(carb) || false}
                      onClick={() => {
                        const carbs = quizData.carbs || []
                        if (carbs.includes(carb)) {
                          updateQuizData('carbs', carbs.filter(c => c !== carb))
                        } else {
                          updateQuizData('carbs', [...carbs, carb])
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-orange-600">Opções Plus</h3>
                <p className="text-gray-500 mb-6">Necessário assinar plano plus</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                  {['Pão francês', 'Pão de forma', 'Goma de tapioca', 'Mandioca cozida', 'Milho verde cozido', 'Arroz integral', 'Cuscuz de milho'].map((carb) => (
                    <FoodCard
                      key={carb}
                      item={carb}
                      
                      isSelected={false}
                      onClick={() => {}}
                      isPremium={true}
                      disabled={true}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 5:


        return (
          <div className="text-center space-y-8">
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Opções Básicas</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Cenoura', 'Beterraba', 'Tomate', 'Abobrinha', 'Brócolis'].map((vegetable) => (
                    <FoodCard
                      key={vegetable}
                      item={vegetable}

                      isSelected={quizData.vegetables?.includes(vegetable) || false}
                      onClick={() => {
                        const vegetables = quizData.vegetables || []
                        if (vegetables.includes(vegetable)) {
                          updateQuizData('vegetables', vegetables.filter(v => v !== vegetable))
                        } else {
                          updateQuizData('vegetables', [...vegetables, vegetable])
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-orange-600">Opções Plus</h3>
                <p className="text-gray-500 mb-6">Necessário assinar plano plus</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Chuchu', 'Berinjela', 'Couve-flor', 'Jiló'].map((vegetable) => (
                    <FoodCard
                      key={vegetable}
                      item={vegetable}

                      isSelected={false}
                      onClick={() => {
                        alert('Para acessar esta opção, você precisa assinar o Plano Plus!')
                      }}
                      isPremium={true}
                      disabled={true}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 6:


        return (
          <div className="text-center space-y-8">
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Opções Básicas</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Alface', 'Rúcula', 'Agrião', 'Espinafre'].map((green) => (
                    <FoodCard
                      key={green}
                      item={green}

                      isSelected={quizData.greens?.includes(green) || false}
                      onClick={() => {
                        const greens = quizData.greens || []
                        if (greens.includes(green)) {
                          updateQuizData('greens', greens.filter(g => g !== green))
                        } else {
                          updateQuizData('greens', [...greens, green])
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-orange-600">Opções Plus</h3>
                <p className="text-gray-500 mb-6">Necessário assinar plano plus</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Couve', 'Acelga', 'Almeirão', 'Chicória'].map((green) => (
                    <FoodCard
                       key={green}
                       item={green}
 
                       isSelected={false}
                       onClick={() => {
                         alert('Para acessar esta opção, você precisa assinar o Plano Plus!')
                       }}
                       isPremium={true}
                       disabled={true}
                     />
                   ))}
                 </div>
               </div>
             </div>
           </div>
         )

      case 7:


        return (
          <div className="text-center space-y-8">
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Opções Básicas</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Banana', 'Maçã', 'Abacaxi', 'Laranja', 'Melância'].map((fruit) => (
                    <FoodCard
                      key={fruit}
                      item={fruit}

                      isSelected={quizData.fruits?.includes(fruit) || false}
                      onClick={() => {
                        const fruits = quizData.fruits || []
                        if (fruits.includes(fruit)) {
                          updateQuizData('fruits', fruits.filter(f => f !== fruit))
                        } else {
                          updateQuizData('fruits', [...fruits, fruit])
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-orange-600">Opções Plus</h3>
                <p className="text-gray-500 mb-6">Necessário assinar plano plus</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Manga', 'Uva', 'Pêra', 'Kiwi', 'Morango', 'Mamão'].map((fruit) => (
                    <FoodCard
                      key={fruit}
                      item={fruit}

                      isSelected={false}
                      onClick={() => {
                        alert('Para acessar esta opção, você precisa assinar o Plano Plus!')
                      }}
                      isPremium={true}
                      disabled={true}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 8:


        return (
          <div className="text-center space-y-8">
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Opções Básicas</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Requeijão', 'Iogurte Natural', 'Leite', 'Queijo Muçarela'].map((dairy) => (
                    <FoodCard
                      key={dairy}
                      item={dairy}

                      isSelected={quizData.dairy?.includes(dairy) || false}
                      onClick={() => {
                        const dairyList = quizData.dairy || []
                        if (dairyList.includes(dairy)) {
                          updateQuizData('dairy', dairyList.filter(d => d !== dairy))
                        } else {
                          updateQuizData('dairy', [...dairyList, dairy])
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
            
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-orange-600">Opções Plus</h3>
                <p className="text-gray-500 mb-6">Necessário assinar plano plus</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Queijo Cottage', 'Cream Cheese', 'Iogurte Grego'].map((dairy) => (
                    <FoodCard
                      key={dairy}
                      item={dairy}

                      isSelected={false}
                      onClick={() => {
                        alert('Para acessar esta opção, você precisa assinar o Plano Plus!')
                      }}
                      isPremium={true}
                      disabled={true}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 9:

        
        return (
          <div className="text-center space-y-8">
            
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-gray-800">Opções Básicas</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Castanha-do-pará', 'Azeite de oliva', 'Abacate', 'Castanha de caju', 'Nozes'].map((fat) => (
                    <FoodCard
                      key={fat}
                      item={fat}

                      isSelected={quizData.fats?.includes(fat) || false}
                      onClick={() => {
                        const fats = quizData.fats || []
                        if (fats.includes(fat)) {
                          updateQuizData('fats', fats.filter(f => f !== fat))
                        } else {
                          updateQuizData('fats', [...fats, fat])
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-2 text-orange-600">Opções Plus</h3>
                <p className="text-gray-500 mb-6">Necessário assinar plano plus</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Amendoim', 'Amêndoas', 'Pistache', 'Óleo de coco', 'Tahine'].map((fat) => (
                    <FoodCard
                      key={fat}
                      item={fat}

                      isSelected={false}
                      onClick={() => {
                        alert('Para acessar esta opção, você precisa assinar o Plano Plus!')
                      }}
                      isPremium={true}
                      disabled={true}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 10:

        
        return (
          <div className="text-center space-y-8">
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {['Café puro', 'Suco de uva', 'Suco de limão', 'Água', 'Vitamina de banana'].map((drink) => (
                <FoodCard
                  key={drink}
                  item={drink}
                  
                  isSelected={quizData.drinks?.includes(drink) || false}
                  onClick={() => {
                    const drinks = quizData.drinks || []
                    if (drinks.includes(drink)) {
                      updateQuizData('drinks', drinks.filter(d => d !== drink))
                    } else {
                      updateQuizData('drinks', [...drinks, drink])
                    }
                  }}
                />
              ))}
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-2 text-orange-600">Opções Plus</h3>
              <p className="text-gray-500 mb-6">Necessário assinar plano plus</p>
              <div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                  {['Suco de laranja', 'Vitamina de morango', 'Vitamina de mamão', 'Suco de maracujá'].map((drink) => (
                    <FoodCard
                      key={drink}
                      item={drink}

                      isSelected={false}
                      onClick={() => {
                        alert('Para acessar esta opção, você precisa assinar o Plano Plus!')
                      }}
                      isPremium={true}
                      disabled={true}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )

      case 11:
        return (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Quantas refeições você realiza por dia?</h2>
            <p className="text-gray-600">Isso nos ajudará a montar seu plano alimentar</p>
            
            <div className="space-y-3 text-left max-w-md mx-auto">
              {[2, 3, 4, 5, 6].map((meals) => (
                <div 
                  key={meals} 
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                    quizData.mealsPerDay === meals 
                      ? 'border-blue-500 bg-blue-50 shadow-md' 
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => updateQuizData('mealsPerDay', meals)}
                >
                  <div className="font-semibold">{meals} refeição{meals > 1 ? 'ões' : ''} por dia</div>
                </div>
              ))}
            </div>
          </div>
        )

      case 12:
        return (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Seus dados físicos</h2>
            <p className="text-gray-600">Precisamos dessas informações para calcular suas necessidades</p>
            
            <div className="space-y-4 max-w-md mx-auto">
              <div>
                <label htmlFor="weight" className="block text-left mb-2 font-medium text-gray-700">Peso (kg)</label>
                <input
                  type="number"
                  id="weight"
                  value={quizData.weight || ''}
                  onChange={(e) => updateQuizData('weight', parseFloat(e.target.value))}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Ex: 70"
                />
              </div>
              
              <div>
                <label htmlFor="height" className="block text-left mb-2 font-medium text-gray-700">Altura (cm)</label>
                <input
                  type="number"
                  id="height"
                  value={quizData.height || ''}
                  onChange={(e) => updateQuizData('height', parseFloat(e.target.value))}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Ex: 175"
                />
              </div>
              
              <div>
                <label htmlFor="age" className="block text-left mb-2 font-medium text-gray-700">Idade</label>
                <input
                  type="number"
                  id="age"
                  value={quizData.age || ''}
                  onChange={(e) => updateQuizData('age', parseInt(e.target.value))}
                  className="w-full p-3 border rounded-lg"
                  placeholder="Ex: 25"
                />
              </div>
            </div>
          </div>
        )

      case 13:
        return (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Qual seu objetivo?</h2>
            <p className="text-gray-600">Isso definirá suas calorias diárias</p>
            
            <div className="space-y-4 text-left max-w-md mx-auto">
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.objective === 'perda_agressivo' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('objective', 'perda_agressivo')}
              >
                <div className="font-semibold">Perda de peso agressivo</div>
                <div className="text-sm text-gray-600">Redução de 500kcal do GET</div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.objective === 'emagrecer' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('objective', 'emagrecer')}
              >
                <div className="font-semibold">Emagrecer</div>
                <div className="text-sm text-gray-600">Redução de 300kcal do GET</div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.objective === 'manter' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('objective', 'manter')}
              >
                <div className="font-semibold">Manter peso</div>
                <div className="text-sm text-gray-600">Manter mesma kcal do GET</div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.objective === 'ganho_seco' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('objective', 'ganho_seco')}
              >
                <div className="font-semibold">Ganho de massa magra</div>
                <div className="text-sm text-gray-600">Aumento de 250kcal do GET</div>
              </div>
              
              <div 
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-200 ${
                  quizData.objective === 'ganhar_peso' 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
                onClick={() => updateQuizData('objective', 'ganhar_peso')}
              >
                <div className="font-semibold">Ganhar peso</div>
                <div className="text-sm text-gray-600">Aumento de 500kcal do GET</div>
              </div>
            </div>
          </div>
        )

      case 14:
        return (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ChevronRight className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900">Parabéns!</h2>
            <p className="text-gray-600">Seu plano nutricional personalizado está pronto</p>
            
            <div className="bg-gray-50 rounded-lg p-6 text-left max-w-md mx-auto">
              <h3 className="font-semibold mb-4">Resumo do seu perfil:</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Sexo:</strong> {quizData.gender}</p>
                <p><strong>Atividade:</strong> {quizData.activityFactor}</p>
                <p><strong>Descrição:</strong> {quizData.description}</p>
                <p><strong>Refeições/dia:</strong> {quizData.mealsPerDay}</p>
                <p><strong>Peso:</strong> {quizData.weight}kg</p>
                <p><strong>Altura:</strong> {quizData.height}cm</p>
                <p><strong>Idade:</strong> {quizData.age} anos</p>
                <p><strong>Objetivo:</strong> {quizData.objective}</p>
                <p><strong>Vegetariano:</strong> {isVegetarian ? 'Sim' : 'Não'}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <Button className="w-full bg-green-600 hover:bg-green-700">
                Ver Meu Plano Nutricional
              </Button>
              <Button variant="outline" className="w-full">
                Assinar Plano Plus para mais opções
              </Button>
            </div>
          </div>
        )

      default:
        return (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Em desenvolvimento...</h2>
            <p className="text-gray-600">Esta página está sendo criada</p>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Progress value={progress} className="h-2" />
          <p className="text-center text-sm text-gray-600 mt-2">
            Passo {currentStep + 1} de {totalSteps}
          </p>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            {renderStep()}
            
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                Anterior
              </Button>
              <Button
                onClick={nextStep}
                disabled={
                  (currentStep === 0 && !quizData.gender) ||
                  (currentStep === 1 && !quizData.activityFactor) ||
                  (currentStep === 2 && !quizData.description) ||
                  (currentStep === 3 && (!quizData.proteins || quizData.proteins.length === 0)) ||
                  (currentStep === 4 && (!quizData.carbs || quizData.carbs.length === 0)) ||
                  (currentStep === 5 && (!quizData.vegetables || quizData.vegetables.length === 0)) ||
                  (currentStep === 6 && (!quizData.greens || quizData.greens.length === 0)) ||
                  (currentStep === 7 && (!quizData.fruits || quizData.fruits.length === 0)) ||
                  (currentStep === 8 && (!quizData.dairy || quizData.dairy.length === 0)) ||
                  (currentStep === 9 && (!quizData.fats || quizData.fats.length === 0)) ||
                  (currentStep === 10 && (!quizData.drinks || quizData.drinks.length === 0)) ||
                  (currentStep === 11 && !quizData.mealsPerDay) ||
                  (currentStep === 12 && (!quizData.weight || !quizData.height || !quizData.age)) ||
                  (currentStep === 13 && !quizData.objective)
                }
              >
                {currentStep === totalSteps ? 'Ver Meu Plano' : 'Próximo'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}