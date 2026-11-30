"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { formatBRL } from "@/lib/format"
import { selectionIsPurchasable, store } from "@/data/catalog"
import { getProduct } from "@/lib/loja"

export function CartSheet() {
  const { lines, count, subtotal, open, setOpen, setQty, remove } = useCart()
  const missing = Math.max(store.freeShippingCents - subtotal, 0)
  const esgotados = lines.filter(
    (line) => !selectionIsPurchasable(getProduct(line.slug), line.colorId, line.size),
  )

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        className="gap-0 bg-background p-0 opacity-100! data-[side=right]:w-full data-[side=right]:max-w-none data-[side=right]:sm:max-w-md"
      >
        <SheetHeader className="border-b">
          <SheetTitle className="font-heading text-2xl">Sacola</SheetTitle>
          <SheetDescription>
            {count === 0
              ? "Nenhum par por aqui ainda."
              : `${count} ${count === 1 ? "peça" : "peças"}`}
          </SheetDescription>
        </SheetHeader>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-4 px-5">
            <p className="font-heading text-3xl text-primary">
              Sua sacola está leve.
            </p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Os pares da coleção estão na vitrine. Escolha cor e número e volte
              para fechar o pedido.
            </p>
              <Button
                nativeButton={false}
                className="h-11 px-5"
                onClick={() => setOpen(false)}
                render={<Link href="/produtos" />}
              >
              Ver a coleção
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {lines.map((line) => (
                <li key={line.key} className="flex gap-3">
                  <Link
                    href={`/produtos/${line.slug}`}
                    onClick={() => setOpen(false)}
                    className="relative size-20 shrink-0 overflow-hidden bg-photo-stage"
                  >
                    <Image
                      src={line.image}
                      alt={line.name}
                      fill
                      sizes="80px"
                      className="object-contain p-1"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
                          {line.brand}
                        </p>
                        <p className="leading-tight">{line.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {line.colorName} · nº {line.size}
                          {esgotados.some((item) => item.key === line.key) ? " · esgotado" : ""}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remover ${line.name}`}
                        onClick={() => remove(line.key)}
                        className="text-muted-foreground hover:text-foreground"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex h-11 items-center border border-input">
                        <button
                          type="button"
                          className="grid size-11 place-items-center"
                          aria-label="Diminuir quantidade"
                          onClick={() => setQty(line.key, line.qty - 1)}
                        >
                          <Minus className="size-3" />
                        </button>
                        <span className="w-6 text-center text-sm">{line.qty}</span>
                        <button
                          type="button"
                          className="grid size-11 place-items-center"
                          aria-label="Aumentar quantidade"
                          onClick={() => setQty(line.key, line.qty + 1)}
                        >
                          <Plus className="size-3" />
                        </button>
                      </div>
                      <p className="text-sm">{formatBRL(line.price * line.qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <SheetFooter className="border-t bg-background">
              <div className="flex items-center justify-between text-sm">
                <span>Subtotal</span>
                <span className="font-medium">{formatBRL(subtotal)}</span>
              </div>
              <p className="text-xs text-muted-foreground">
                {missing > 0
                  ? `Faltam ${formatBRL(missing)} para frete grátis em Brasília.`
                  : "Frete grátis para Brasília neste pedido."}
              </p>
              {esgotados.length > 0 ? (
                <p className="text-sm text-destructive">Remova o que esgotou para fechar o pedido.</p>
              ) : (
                <Button
                  nativeButton={false}
                  className="h-11"
                  onClick={() => setOpen(false)}
                  render={<Link href="/checkout" />}
                >
                  Fechar pedido
                </Button>
              )}
              <Button
                nativeButton={false}
                variant="outline"
                className="h-11"
                onClick={() => setOpen(false)}
                render={<Link href="/sacola" />}
              >
                Ver sacola
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
