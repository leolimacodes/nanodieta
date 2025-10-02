import { NextRequest, NextResponse } from 'next/server'

interface CalculationData {
  gender: string
  weight: number
  height: number
  age: number
  activityFactor: number
  objective: string
  isVegetarian?: boolean
  biotype?: string
}

export async function POST(request: NextRequest) {
  try {
    const data: CalculationData = await request.json()
    
    const { gender, weight, height, age, activityFactor, objective, isVegetarian, biotype } = data
    
    // Calcular Taxa Metabólica Basal (TMB) usando Harris-Benedict
    let tmb: number
    if (gender === 'masculino') {
      tmb = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    } else {
      tmb = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
    }
    
    // Calcular Gasto Energético Total (GET)
    let get = tmb * activityFactor
    
    // Ajustar por biotipo (se fornecido)
    if (biotype) {
      const biotypeFactors = {
        ectomorfo: 1.1,
        mesomorfo: 1.0,
        endomorfo: 0.9
      }
      get *= biotypeFactors[biotype as keyof typeof biotypeFactors] || 1.0
    }
    
    // Ajustar por objetivo
    let targetCalories = get
    switch (objective) {
      case 'perda_agressivo':
        targetCalories = get - 500
        break
      case 'emagrecer':
        targetCalories = get - 300
        break
      case 'manter':
        targetCalories = get
        break
      case 'ganho_seco':
        targetCalories = get + 250
        break
      case 'ganhar_peso':
        targetCalories = get + 500
        break
    }
    
    // Calcular IMC
    const heightInMeters = height / 100
    const imc = weight / (heightInMeters * heightInMeters)
    
    // Classificar IMC
    let imcClassification = ''
    if (imc < 18.5) {
      imcClassification = 'Magreza ou abaixo do peso'
    } else if (imc < 25) {
      imcClassification = 'Peso normal'
    } else if (imc < 30) {
      imcClassification = 'Sobrepeso'
    } else if (imc < 35) {
      imcClassification = 'Obesidade Grau I'
    } else if (imc < 40) {
      imcClassification = 'Obesidade Grau II'
    } else {
      imcClassification = 'Obesidade Grau III (mórbida)'
    }
    
    // Calcular distribuição de macronutrientes
    let macroDistribution
    if (isVegetarian) {
      macroDistribution = {
        carbs: 0.55,
        proteins: 0.25,
        fats: 0.30
      }
    } else {
      macroDistribution = {
        carbs: 0.50,
        proteins: 0.25,
        fats: 0.25
      }
    }
    
    const caloriesFromCarbs = targetCalories * macroDistribution.carbs
    const caloriesFromProteins = targetCalories * macroDistribution.proteins
    const caloriesFromFats = targetCalories * macroDistribution.fats
    
    const gramsCarbs = caloriesFromCarbs / 4
    const gramsProteins = caloriesFromProteins / 4
    const gramsFats = caloriesFromFats / 9
    
    // Calcular % de gordura (fórmula da Marinha dos EUA)
    let bodyFatPercentage = 0
    if (gender === 'masculino') {
      // Fórmula simplificada (precisaria de medidas de circunferência)
      bodyFatPercentage = (1.20 * imc) + (0.23 * age) - 16.2
    } else {
      bodyFatPercentage = (1.20 * imc) + (0.23 * age) - 5.4
    }
    
    const result = {
      tmb: Math.round(tmb),
      get: Math.round(get),
      targetCalories: Math.round(targetCalories),
      imc: Math.round(imc * 100) / 100,
      imcClassification,
      bodyFatPercentage: Math.round(bodyFatPercentage * 100) / 100,
      macroDistribution: {
        carbs: {
          percentage: Math.round(macroDistribution.carbs * 100),
          calories: Math.round(caloriesFromCarbs),
          grams: Math.round(gramsCarbs)
        },
        proteins: {
          percentage: Math.round(macroDistribution.proteins * 100),
          calories: Math.round(caloriesFromProteins),
          grams: Math.round(gramsProteins)
        },
        fats: {
          percentage: Math.round(macroDistribution.fats * 100),
          calories: Math.round(caloriesFromFats),
          grams: Math.round(gramsFats)
        }
      }
    }
    
    return NextResponse.json(result)
  } catch (error) {
    console.error('Error calculating nutrition:', error)
    return NextResponse.json({ error: 'Failed to calculate nutrition' }, { status: 500 })
  }
}