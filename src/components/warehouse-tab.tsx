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
import { createItem } from '@/app/actions'

type Item = {
  id: string
  name: string
  type: string
  price: number
  rarity: string
  heroId: string | null
  hero: { name: string } | null
}

interface WarehouseTabProps {
  items: Item[]
  onRefresh: () => void
}

export function WarehouseTab({ items, onRefresh }: WarehouseTabProps) {
  const [isPending, startTransition] = useTransition()
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    price: '',
    rarity: '',
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    
    startTransition(async () => {
      const result = await createItem(form)
      if (result.success) {
        setFormData({ name: '', type: '', price: '', rarity: '' })
        onRefresh()
      } else {
        alert(result.error)
      }
    })
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Легендарный':
        return 'text-orange-600 dark:text-orange-400 font-semibold'
      case 'Эпический':
        return 'text-purple-600 dark:text-purple-400'
      case 'Редкий':
        return 'text-blue-600 dark:text-blue-400'
      case 'Обычный':
        return 'text-gray-600 dark:text-gray-400'
      default:
        return ''
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Добавить предмет</CardTitle>
          <CardDescription>Создайте новый предмет для склада</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Название</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Меч света"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Тип</Label>
                <Input
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  required
                  placeholder="Оружие"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Цена</Label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                  min="0"
                  placeholder="1000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rarity">Редкость</Label>
                <Select
                  name="rarity"
                  value={formData.rarity}
                  onValueChange={(value) => setFormData({ ...formData, rarity: value })}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите редкость" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Обычный">Обычный</SelectItem>
                    <SelectItem value="Редкий">Редкий</SelectItem>
                    <SelectItem value="Эпический">Эпический</SelectItem>
                    <SelectItem value="Легендарный">Легендарный</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Добавление...' : 'Добавить предмет'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Все предметы</CardTitle>
          <CardDescription>Список всех предметов на складе</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Название</TableHead>
                  <TableHead>Тип</TableHead>
                  <TableHead>Цена</TableHead>
                  <TableHead>Редкость</TableHead>
                  <TableHead>Владелец</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground">
                      Нет предметов
                    </TableCell>
                  </TableRow>
                ) : (
                  items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.type}</TableCell>
                      <TableCell>{item.price.toLocaleString()} золота</TableCell>
                      <TableCell className={getRarityColor(item.rarity)}>
                        {item.rarity}
                      </TableCell>
                      <TableCell>
                        {item.hero ? item.hero.name : '—'}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
