'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

type Item = {
  id: string
  name: string
  type: string
  price: number
  rarity: string
  heroId: string | null
}

interface LegendariesTabProps {
  items: Item[]
}

export function LegendariesTab({ items }: LegendariesTabProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Легендарные предметы</CardTitle>
        <CardDescription>
          Список всех легендарных предметов без владельца
        </CardDescription>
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
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground">
                    Нет легендарных предметов без владельца
                  </TableCell>
                </TableRow>
              ) : (
                items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>{item.price.toLocaleString()} золота</TableCell>
                    <TableCell className="text-orange-600 dark:text-orange-400 font-semibold">
                      {item.rarity}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
