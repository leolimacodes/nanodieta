import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    // Limpar dados existentes
    await db.userProtein.deleteMany()
    await db.userCarb.deleteMany()
    await db.userVegetable.deleteMany()
    await db.userGreen.deleteMany()
    await db.userFruit.deleteMany()
    await db.userDairy.deleteMany()
    await db.userFat.deleteMany()
    await db.userDrink.deleteMany()
    
    await db.protein.deleteMany()
    await db.carb.deleteMany()
    await db.vegetable.deleteMany()
    await db.green.deleteMany()
    await db.fruit.deleteMany()
    await db.dairy.deleteMany()
    await db.fat.deleteMany()
    await db.drink.deleteMany()

    // Proteínas
    const proteins = [
      // Básicas
      { name: 'Peito de frango grelhado', calories: 120, carbs: 0.55, proteins: 31.0, fats: 3.6, plan: 'basic', isVegetarian: false },
      { name: 'Patinho refogado', calories: 150, carbs: 0.74, proteins: 27.8, fats: 5.58, plan: 'basic', isVegetarian: false },
      { name: 'Alcatra grelhada', calories: 200, carbs: 0.0, proteins: 31.8, fats: 11.6, plan: 'basic', isVegetarian: false },
      { name: 'Tilápia grelhada', calories: 100, carbs: 0.0, proteins: 18.0, fats: 4.68, plan: 'basic', isVegetarian: false },
      
      // Plus
      { name: 'Acém refogado', calories: 180, carbs: 1.28, proteins: 26.0, fats: 11.4, plan: 'plus', isVegetarian: false },
      { name: 'Músculo bovino cozido', calories: 150, carbs: 0.0, proteins: 31.1, fats: 6.67, plan: 'plus', isVegetarian: false },
      { name: 'Salmão grelhado', calories: 150, carbs: 0.0, proteins: 22.6, fats: 1.18, plan: 'plus', isVegetarian: false },
      { name: 'Sobrecoxa de frango assada com pele', calories: 200, carbs: 0.0, proteins: 28.0, fats: 10.0, plan: 'plus', isVegetarian: false },
      { name: 'Coxão mole grelhado', calories: 180, carbs: 0.0, proteins: 31.0, fats: 10.0, plan: 'plus', isVegetarian: false },
      { name: 'Lombo suíno grelhado', calories: 180, carbs: 0.0, proteins: 28.0, fats: 10.0, plan: 'plus', isVegetarian: false },
      { name: 'Pernil suíno grelhado', calories: 180, carbs: 0.0, proteins: 28.0, fats: 10.0, plan: 'plus', isVegetarian: false },
      
      // Vegetarianas
      { name: 'Soja cozida', calories: 141, carbs: 10.0, proteins: 12.4, fats: 6.0, plan: 'vegetarian', isVegetarian: true },
      { name: 'Feijão carioca cozido', calories: 76, carbs: 13.6, proteins: 4.8, fats: 0.5, plan: 'vegetarian', isVegetarian: true },
      { name: 'Lentilha cozida', calories: 93, carbs: 16.3, proteins: 6.3, fats: 0.5, plan: 'vegetarian', isVegetarian: true },
      { name: 'Grão-de-bico cozido', calories: 115, carbs: 20.8, proteins: 7.5, fats: 1.9, plan: 'vegetarian', isVegetarian: true },
      { name: 'Ervilha cozida', calories: 74, carbs: 13.4, proteins: 4.6, fats: 0.4, plan: 'vegetarian', isVegetarian: true },
      { name: 'Tofu (soja, queijo)', calories: 64, carbs: 2.1, proteins: 6.6, fats: 4.0, plan: 'vegetarian', isVegetarian: true },
      { name: 'Tempeh', calories: 193, carbs: 9.4, proteins: 20.3, fats: 10.8, plan: 'vegetarian', isVegetarian: true },
      { name: 'Ovo de galinha', calories: 126, carbs: 2.8, proteins: 9.0, fats: 8.7, plan: 'vegetarian', isVegetarian: true },
    ]

    for (const protein of proteins) {
      await db.protein.create({ data: protein })
    }

    // Carboidratos
    const carbs = [
      // Comida - Básico
      { name: 'Arroz branco cozido', calories: 129, carbs: 28.2, proteins: 2.7, fats: 0.3, plan: 'basic', type: 'comida' },
      { name: 'Macarrão cozido', calories: 124, carbs: 25.1, proteins: 5.0, fats: 0.8, plan: 'basic', type: 'comida' },
      { name: 'Batata-inglesa cozida', calories: 77, carbs: 17.9, proteins: 2.0, fats: 0.1, plan: 'basic', type: 'comida' },
      { name: 'Batata-doce cozida', calories: 76, carbs: 17.7, proteins: 1.4, fats: 0.1, plan: 'basic', type: 'comida' },
      
      // Lanche - Básico
      { name: 'Pão francês (50g 1unidade)', calories: 300, carbs: 58.7, proteins: 8.0, fats: 3.1, plan: 'basic', type: 'lanche' },
      { name: 'Pão de forma (25g 1 fatia)', calories: 265, carbs: 49.1, proteins: 9.2, fats: 3.2, plan: 'basic', type: 'lanche' },
      { name: 'Goma de tapioca', calories: 289, carbs: 71.9, proteins: 0.36, fats: 0.0, plan: 'basic', type: 'lanche' },
      
      // Comida - Plus
      { name: 'Mandioca cozida', calories: 120, carbs: 29.7, proteins: 0.64, fats: 0.24, plan: 'plus', type: 'comida' },
      { name: 'Inhame cozido', calories: 89, carbs: 20.5, proteins: 2.30, fats: 0.14, plan: 'plus', type: 'comida' },
      { name: 'Milho verde cozido', calories: 97, carbs: 18.4, proteins: 3.40, fats: 2.00, plan: 'plus', type: 'comida' },
      { name: 'Arroz integral cozido', calories: 108, carbs: 23.5, proteins: 2.44, fats: 0.87, plan: 'plus', type: 'comida' },
      { name: 'Macarrão integral cozido', calories: 123, carbs: 26.3, proteins: 4.89, fats: 0.56, plan: 'plus', type: 'comida' },
      { name: 'Abóbora cabotiá cozida', calories: 50, carbs: 10.8, proteins: 1.44, fats: 0.73, plan: 'plus', type: 'comida' },
      { name: 'Mandioquinha cozida', calories: 118, carbs: 17.8, proteins: 0.80, fats: 5.16, plan: 'plus', type: 'comida' },
      { name: 'Purê de abóbora cabotiá', calories: 50, carbs: 10.8, proteins: 1.44, fats: 0.73, plan: 'plus', type: 'comida' },
      { name: 'Purê de batata', calories: 65, carbs: 10.9, proteins: 1.60, fats: 1.93, plan: 'plus', type: 'comida' },
      
      // Lanche - Plus
      { name: 'Cuscuz de milho cozido', calories: 113, carbs: 25.3, proteins: 2.2, fats: 0.7, plan: 'plus', type: 'lanche' },
      { name: 'Rap10 (40g 1unidade)', calories: 228, carbs: 50.0, proteins: 6.0, fats: 4.0, plan: 'plus', type: 'lanche' },
      { name: 'Pão francês integral (50g 1 unidade)', calories: 246, carbs: 46.1, proteins: 9.7, fats: 4.2, plan: 'plus', type: 'lanche' },
      { name: 'Pão de forma integral (25g 1 fatia)', calories: 253, carbs: 49.9, proteins: 9.4, fats: 3.7, plan: 'plus', type: 'lanche' },
    ]

    for (const carb of carbs) {
      await db.carb.create({ data: carb })
    }

    // Legumes
    const vegetables = [
      // Básicos
      { name: 'Cenoura', calories: 41, carbs: 9.58, proteins: 0.93, fats: 0.24, plan: 'basic' },
      { name: 'Abobrinha', calories: 17, carbs: 3.11, proteins: 1.21, fats: 0.32, plan: 'basic' },
      { name: 'Chuchu', calories: 20, carbs: 4.52, proteins: 0.60, fats: 0.10, plan: 'basic' },
      { name: 'Berinjela', calories: 25, carbs: 5.88, proteins: 0.98, fats: 0.20, plan: 'basic' },
      { name: 'Tomate', calories: 18, carbs: 3.89, proteins: 0.88, fats: 0.20, plan: 'basic' },
      { name: 'Beterraba', calories: 43, carbs: 9.56, proteins: 1.61, fats: 0.17, plan: 'basic' },
      { name: 'Brócolis', calories: 34, carbs: 6.64, proteins: 2.82, fats: 0.37, plan: 'basic' },
      { name: 'Couve-flor', calories: 30, carbs: 4.7, proteins: 3.0, fats: 0.5, plan: 'basic' },
      
      // Plus
      { name: 'Jiló', calories: 27, carbs: 6.2, proteins: 1.4, fats: 0.2, plan: 'plus' },
      { name: 'Moranga', calories: 25, carbs: 6.0, proteins: 1.0, fats: 0.1, plan: 'plus' },
      { name: 'Pepino', calories: 10, carbs: 2.1, proteins: 0.8, fats: 0.1, plan: 'plus' },
      { name: 'Quiabo', calories: 30, carbs: 6.4, proteins: 1.9, fats: 0.3, plan: 'plus' },
      { name: 'Vagem', calories: 27, carbs: 5.7, proteins: 2.0, fats: 0.2, plan: 'plus' },
    ]

    for (const vegetable of vegetables) {
      await db.vegetable.create({ data: vegetable })
    }

    // Folhas verdes
    const greens = [
      { name: 'Alface' },
      { name: 'Rúcula' },
      { name: 'Agrião' },
      { name: 'Espinafre' },
      { name: 'Couve' },
      { name: 'Acelga' },
      { name: 'Chicória' },
    ]

    for (const green of greens) {
      await db.green.create({ data: green })
    }

    // Frutas
    const fruits = [
      // Básicas
      { name: 'Banana', calories: 89, carbs: 22.8, proteins: 1.09, fats: 0.33, plan: 'basic' },
      { name: 'Maçã', calories: 52, carbs: 13.81, proteins: 0.26, fats: 0.17, plan: 'basic' },
      { name: 'Abacaxi', calories: 50, carbs: 13.12, proteins: 0.54, fats: 0.12, plan: 'basic' },
      { name: 'Laranja', calories: 47, carbs: 11.75, proteins: 0.94, fats: 0.12, plan: 'basic' },
      { name: 'Melancia', calories: 30, carbs: 7.55, proteins: 0.61, fats: 0.15, plan: 'basic' },
      
      // Plus
      { name: 'Morango', calories: 32, carbs: 7.68, proteins: 0.67, fats: 0.30, plan: 'plus' },
      { name: 'Manga', calories: 60, carbs: 15.0, proteins: 0.82, fats: 0.38, plan: 'plus' },
      { name: 'Uva', calories: 69, carbs: 18.1, proteins: 0.72, fats: 0.16, plan: 'plus' },
      { name: 'Mamão', calories: 43, carbs: 10.8, proteins: 0.47, fats: 0.26, plan: 'plus' },
      { name: 'Melão', calories: 34, carbs: 8.16, proteins: 0.84, fats: 0.19, plan: 'plus' },
      { name: 'Tangerina', calories: 53, carbs: 13.34, proteins: 0.81, fats: 0.31, plan: 'plus' },
      { name: 'Pêra', calories: 57, carbs: 15.2, proteins: 0.40, fats: 0.10, plan: 'plus' },
      { name: 'Pêssego', calories: 39, carbs: 9.6, proteins: 0.90, fats: 0.10, plan: 'plus' },
      { name: 'Tâmara', calories: 282, carbs: 75.0, proteins: 2.5, fats: 0.15, plan: 'plus' },
      { name: 'Goiaba', calories: 68, carbs: 14.0, proteins: 2.6, fats: 0.90, plan: 'plus' },
      { name: 'Maracujá', calories: 97, carbs: 23.4, proteins: 2.2, fats: 0.40, plan: 'plus' },
    ]

    for (const fruit of fruits) {
      await db.fruit.create({ data: fruit })
    }

    // Laticínios
    const dairy = [
      // Básicos
      { name: 'Iogurte natural', calories: 61, carbs: 4.7, proteins: 3.5, fats: 3.0, plan: 'basic' },
      { name: 'Requeijão', calories: 300, carbs: 3.7, proteins: 11.0, fats: 26.7, plan: 'basic' },
      { name: 'Leite integral', calories: 61, carbs: 4.8, proteins: 3.2, fats: 3.3, plan: 'basic' },
      { name: 'Queijo muçarela', calories: 302, carbs: 3.8, proteins: 25.9, fats: 20.0, plan: 'basic' },
      
      // Plus
      { name: 'Leite desnatado', calories: 34, carbs: 5.0, proteins: 3.4, fats: 0.1, plan: 'plus' },
      { name: 'Queijo frescal', calories: 90, carbs: 1.1, proteins: 3.3, fats: 7.2, plan: 'plus' },
      { name: 'Cream cheese', calories: 342, carbs: 4.1, proteins: 5.9, fats: 34.2, plan: 'plus' },
    ]

    for (const item of dairy) {
      await db.dairy.create({ data: item })
    }

    // Gorduras
    const fats = [
      { name: 'Castanha-do-pará', calories: 656, carbs: 12.27, proteins: 14.32, fats: 66.43 },
      { name: 'Azeite de oliva', calories: 884, carbs: 0, proteins: 0, fats: 100 },
      { name: 'Abacate (polpa)', calories: 76, carbs: 5.84, proteins: 1.15, fats: 6.21 },
      { name: 'Castanha de caju', calories: 581, carbs: 30.16, proteins: 16.84, fats: 47.77 },
      { name: 'Linhaça', calories: 534, carbs: 28.88, proteins: 18.29, fats: 42.16 },
      { name: 'Nozes', calories: 649, carbs: 18.4, proteins: 14, fats: 59.4 },
    ]

    for (const fat of fats) {
      await db.fat.create({ data: fat })
    }

    // Bebidas
    const drinks = [
      // Básicas
      { name: 'Café (infusão 10%)', calories: 9, carbs: 1.5, proteins: 0.7, fats: 0.1, plan: 'basic' },
      { name: 'Vitamina de banana', calories: 70, carbs: 9.2, proteins: 2.7, fats: 2.6, plan: 'basic' },
      { name: 'Suco de uva', calories: 61, carbs: 14.8, proteins: 0.4, fats: 0.1, plan: 'basic' },
      { name: 'Suco de limão', calories: 47, carbs: 11.1, proteins: 0.9, fats: 0.1, plan: 'basic' },
      { name: 'Água', calories: 0, carbs: 0, proteins: 0, fats: 0, plan: 'basic' },
      
      // Plus
      { name: 'Vitamina de morango', calories: 71, carbs: 10.8, proteins: 2.2, fats: 2.2, plan: 'plus' },
      { name: 'Vitamina de mamão', calories: 90, carbs: 17.6, proteins: 1.7, fats: 1.6, plan: 'plus' },
      { name: 'Suco de laranja', calories: 34, carbs: 7.6, proteins: 0.7, fats: 0.1, plan: 'plus' },
      { name: 'Suco de maracujá', calories: 42, carbs: 9.6, proteins: 0.8, fats: 0.2, plan: 'plus' },
      { name: 'Suco de acerola', calories: 6, carbs: 1.5, proteins: 0.2, fats: 0.1, plan: 'plus' },
      { name: 'Leite integral', calories: 65, carbs: 7.2, proteins: 2.4, fats: 3.0, plan: 'plus' },
      { name: 'Leite desnatado', calories: 37, carbs: 5.1, proteins: 3.1, fats: 0.4, plan: 'plus' },
    ]

    for (const drink of drinks) {
      await db.drink.create({ data: drink })
    }

    return NextResponse.json({ message: 'Database seeded successfully!' })
  } catch (error) {
    console.error('Error seeding database:', error)
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 })
  }
}