'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function createHero(formData: FormData) {
  const name = formData.get('name') as string
  const heroClass = formData.get('class') as string
  const level = parseInt(formData.get('level') as string) || 1

  if (!name || !heroClass) {
    return { error: 'Имя и класс обязательны' }
  }

  try {
    await prisma.hero.create({
      data: {
        name,
        class: heroClass,
        level,
      },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { error: 'Ошибка при создании героя' }
  }
}

export async function createItem(formData: FormData) {
  const name = formData.get('name') as string
  const type = formData.get('type') as string
  const price = parseInt(formData.get('price') as string) || 0
  const rarity = formData.get('rarity') as string
  const heroId = formData.get('heroId') as string | null

  if (!name || !type || !rarity) {
    return { error: 'Имя, тип и редкость обязательны' }
  }

  try {
    await prisma.item.create({
      data: {
        name,
        type,
        price,
        rarity,
        heroId: heroId || null,
      },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { error: 'Ошибка при создании предмета' }
  }
}

export async function assignItemToHero(itemId: string, heroId: string) {
  try {
    await prisma.item.update({
      where: { id: itemId },
      data: { heroId },
    })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { error: 'Ошибка при привязке предмета' }
  }
}

export async function markHeroAsWasted(heroId: string) {
  try {
    // Сбрасываем все предметы героя и помечаем героя как wasted
    await prisma.$transaction([
      prisma.item.updateMany({
        where: { heroId },
        data: { heroId: null },
      }),
      prisma.hero.update({
        where: { id: heroId },
        data: { isWasted: true },
      }),
    ])
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { error: 'Ошибка при сбросе предметов' }
  }
}

export async function getHeroes() {
  try {
    const heroes = await prisma.hero.findMany({
      include: {
        items: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
    return heroes
  } catch (error) {
    return []
  }
}

export async function getItems() {
  try {
    const items = await prisma.item.findMany({
      include: {
        hero: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
    return items
  } catch (error) {
    return []
  }
}

export async function getLegendaryItems() {
  try {
    const items = await prisma.item.findMany({
      where: {
        rarity: 'Легендарный',
        heroId: null,
      },
      orderBy: {
        createdAt: 'desc',
      },
    })
    return items
  } catch (error) {
    return []
  }
}
