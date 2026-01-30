'use client'

import { useState, useTransition } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { createHero, markHeroAsWasted, assignItemToHero } from '@/app/actions'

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
}

interface HeroesTabProps {
  heroes: Hero[]
  items: Item[]
  onRefresh: () => void
}

export function HeroesTab({ heroes, items, onRefresh }: HeroesTabProps) {
  const [isPending, startTransition] = useTransition()
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    level: '1',
  })
  const [assignItemId, setAssignItemId] = useState<string>('')
  const [assignHeroId, setAssignHeroId] = useState<string>('')

  const handleCreateHero = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    
    startTransition(async () => {
      const result = await createHero(form)
      if (result.success) {
        setFormData({ name: '', class: '', level: '1' })
        onRefresh()
      } else {
        alert(result.error)
      }
    })
  }

  const handleWasted = async (heroId: string) => {
    if (!confirm('Вы уверены? Это сбросит все предметы героя.')) {
      return
    }
    
    startTransition(async () => {
      const result = await markHeroAsWasted(heroId)
      if (result.success) {
        onRefresh()
      } else {
        alert(result.error)
      }
    })
  }

  const handleAssignItem = async () => {
    if (!assignItemId || !assignHeroId) {
      alert('Выберите предмет и героя')
      return
    }
    
    startTransition(async () => {
      const result = await assignItemToHero(assignItemId, assignHeroId)
      if (result.success) {
        setAssignItemId('')
        setAssignHeroId('')
        onRefresh()
      } else {
        alert(result.error)
      }
    })
  }

  const calculateEquipmentValue = (hero: Hero) => {
    return hero.items.reduce((sum, item) => sum + item.price, 0)
  }

  const unassignedItems = items.filter((item) => !item.heroId)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Добавить героя</CardTitle>
          <CardDescription>Создайте нового героя</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateHero} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Имя</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Арагорн"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="class">Класс</Label>
                <Input
                  id="class"
                  name="class"
                  value={formData.class}
                  onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                  required
                  placeholder="Воин"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="level">Уровень</Label>
                <Input
                  id="level"
                  name="level"
                  type="number"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  required
                  min="1"
                  placeholder="1"
                />
              </div>
            </div>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Добавление...' : 'Добавить героя'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Привязать предмет к герою</CardTitle>
          <CardDescription>Назначьте предмет герою</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="flex-1 space-y-2">
              <Label htmlFor="assign-item">Предмет</Label>
              <Select value={assignItemId} onValueChange={setAssignItemId}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите предмет" />
                </SelectTrigger>
                <SelectContent>
                  {unassignedItems.length === 0 ? (
                    <SelectItem value="none" disabled>
                      Нет свободных предметов
                    </SelectItem>
                  ) : (
                    unassignedItems.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name} ({item.rarity})
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 space-y-2">
              <Label htmlFor="assign-hero">Герой</Label>
              <Select value={assignHeroId} onValueChange={setAssignHeroId}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите героя" />
                </SelectTrigger>
                <SelectContent>
                  {heroes.map((hero) => (
                    <SelectItem key={hero.id} value={hero.id}>
                      {hero.name} ({hero.class})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleAssignItem}
              disabled={isPending || !assignItemId || !assignHeroId}
            >
              Привязать
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Герои</CardTitle>
          <CardDescription>Список всех героев гильдии</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Имя</TableHead>
                  <TableHead>Класс</TableHead>
                  <TableHead>Уровень</TableHead>
                  <TableHead>Ценность экипировки</TableHead>
                  <TableHead>Предметов</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead>Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {heroes.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">
                      Нет героев
                    </TableCell>
                  </TableRow>
                ) : (
                  heroes.map((hero) => {
                    const equipmentValue = calculateEquipmentValue(hero)
                    return (
                      <TableRow key={hero.id} className={hero.isWasted ? 'opacity-50' : ''}>
                        <TableCell className="font-medium">{hero.name}</TableCell>
                        <TableCell>{hero.class}</TableCell>
                        <TableCell>{hero.level}</TableCell>
                        <TableCell className="font-semibold">
                          {equipmentValue.toLocaleString()} золота
                        </TableCell>
                        <TableCell>{hero.items.length}</TableCell>
                        <TableCell>
                          {hero.isWasted ? (
                            <span className="text-red-600 dark:text-red-400">Wasted</span>
                          ) : (
                            <span className="text-green-600 dark:text-green-400">Активен</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleWasted(hero.id)}
                            disabled={isPending || hero.isWasted}
                          >
                            Wasted
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
