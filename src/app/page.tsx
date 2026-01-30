import { getHeroes, getItems, getLegendaryItems } from './actions'
import { GuildManager } from '@/components/guild-manager'

export default async function Home() {
  const [heroes, items, legendaryItems] = await Promise.all([
    getHeroes(),
    getItems(),
    getLegendaryItems(),
  ])

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Менеджер Гильдии
        </h1>
        <GuildManager
          initialHeroes={heroes}
          initialItems={items}
          initialLegendaryItems={legendaryItems}
        />
      </div>
    </div>
  )
}
