'use client'

import { useState, useTransition } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { WarehouseTab } from './warehouse-tab'
import { HeroesTab } from './heroes-tab'
import { LegendariesTab } from './legendaries-tab'
import { getHeroes, getItems, getLegendaryItems } from '@/app/actions'

type Hero = {
  id: string
  name: string
  class: string
  level: number
  isWasted: boolean
  items: Item[]
}

type Item = {
  id: string
  name: string
  type: string
  price: number
  rarity: string
  heroId: string | null
  hero: Hero | null
}

interface GuildManagerProps {
  initialHeroes: Hero[]
  initialItems: Item[]
  initialLegendaryItems: Item[]
}

export function GuildManager({
  initialHeroes,
  initialItems,
  initialLegendaryItems,
}: GuildManagerProps) {
  const [heroes, setHeroes] = useState<Hero[]>(initialHeroes)
  const [items, setItems] = useState<Item[]>(initialItems)
  const [legendaryItems, setLegendaryItems] = useState<Item[]>(initialLegendaryItems)
  const [isPending, startTransition] = useTransition()

  const refreshData = () => {
    startTransition(async () => {
      const [newHeroes, newItems, newLegendaryItems] = await Promise.all([
        getHeroes(),
        getItems(),
        getLegendaryItems(),
      ])
      setHeroes(newHeroes as Hero[])
      setItems(newItems as Item[])
      setLegendaryItems(newLegendaryItems as Item[])
    })
  }

  return (
    <Tabs defaultValue="warehouse" className="w-full">
      <TabsList className="grid w-full grid-cols-3 mb-6">
        <TabsTrigger value="warehouse">Склад</TabsTrigger>
        <TabsTrigger value="heroes">Герои</TabsTrigger>
        <TabsTrigger value="legendaries">Легендарки</TabsTrigger>
      </TabsList>

      <TabsContent value="warehouse">
        <WarehouseTab items={items} onRefresh={refreshData} />
      </TabsContent>

      <TabsContent value="heroes">
        <HeroesTab
          heroes={heroes}
          items={items}
          onRefresh={refreshData}
        />
      </TabsContent>

      <TabsContent value="legendaries">
        <LegendariesTab items={legendaryItems} />
      </TabsContent>
    </Tabs>
  )
}
