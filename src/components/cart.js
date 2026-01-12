"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ShoppingCart, Trash2, Send } from "lucide-react"

export function Cart({ items, onRemoveItem, onClearCart }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)

  const sendToWhatsApp = () => {
    if (items.length === 0) return

    const categoryEmojis = {
      pizzas: "🍕",
      hamburguesas: "🍔",
      batidos: "🥤",
    }

    let message = "Hola, quiero hacer el siguiente pedido:\n\n"

    items.forEach((item) => {
      const emoji = categoryEmojis[item.category] || "•"
      message += `${emoji} ${item.name}`
      if (item.options.length > 0) {
        message += ` (${item.options.join(", ")})`
      }
      message += ` - ₡${item.price.toLocaleString()}\n`
    })

    message += `\n*Total: ₡${total.toLocaleString()}*`

    const whatsappUrl = `https://wa.me/50612345678?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
    onClearCart()
  }

  if (items.length === 0) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <Card className="mx-auto max-w-6xl border-2 border-primary shadow-2xl shadow-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Tu Pedido ({items.length} {items.length === 1 ? "producto" : "productos"})
          </CardTitle>
        </CardHeader>
        <CardContent className="pb-3">
          <ScrollArea className="max-h-48">
            <div className="space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex items-start justify-between gap-2 rounded-lg bg-secondary p-3">
                  <div className="flex-1 space-y-1">
                    <p className="font-medium leading-none">{item.name}</p>
                    {item.options.length > 0 && (
                      <p className="text-xs text-muted-foreground">{item.options.join(", ")}</p>
                    )}
                    <p className="text-sm font-semibold text-primary">₡{item.price.toLocaleString()}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter className="flex flex-col gap-3 pt-3 sm:flex-row">
          <div className="flex flex-1 items-center justify-between rounded-lg bg-accent/20 p-3">
            <span className="font-semibold">Total:</span>
            <span className="text-xl font-bold text-accent">₡{total.toLocaleString()}</span>
          </div>
          <Button
            size="lg"
            className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90 sm:w-auto"
            onClick={sendToWhatsApp}
          >
            <Send className="h-5 w-5" />
            Enviar por WhatsApp
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
