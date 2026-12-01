"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { Menu, Search, ShoppingBag } from "lucide-react"
import { InstagramIcon } from "@/components/instagram-icon"
import { useCart } from "@/components/cart-provider"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { categories, categoryName, kidsCategoryIds, productIsSellable, store } from "@/data/catalog"
import { products } from "@/lib/loja"
import { PriceTag } from "@/components/price-tag"
import { formatBRL } from "@/lib/format"
import { cn } from "cn"

const kidsNav = [kidsCategoryIds.menina, kidsCategoryIds.menino]
  .map((id) => categories.find((category) => category.id === id))
  .filter((category) => category != null)
const links = [
  { href: "/produtos", label: "Coleção" },
  ...categories
    .filter((category) => category.id !== kidsCategoryIds.menina && category.id !== kidsCategoryIds.menino)
    .slice(0, 4)
    .map((category) => ({
      href: `/produtos?categoria=${category.id}`,
      label: category.name,
    })),
  ...kidsNav.map((category) => ({
    href: `/produtos?categoria=${category.id}`,
    label: category.id === kidsCategoryIds.menina ? "Menina" : "Menino",
  })),
  { href: "/sobre", label: "A loja" },
  { href: "/contato", label: "Contato" },
]

export function SiteHeader() {
  const { count, setOpen, ready } = useCart()
  const [menu, setMenu] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const pool = term
      ? products.filter(
          (product) =>
            productIsSellable(product) &&
            `${product.name} ${product.brand} ${categoryName(product.category)} ${product.caption}`
              .toLowerCase()
              .includes(term),
        )
      : products.filter((product) => product.featured && productIsSellable(product))
    return pool.slice(0, 6)
  }, [query])

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="bg-primary text-primary-foreground">
        <p className="mx-auto max-w-6xl px-4 py-2 text-center text-xs tracking-wide sm:px-6">
          1ª compra: 20% no PIX, exceto itens em promoção
          <span className="hidden sm:inline"> · Frete grátis para Brasília acima de {formatBRL(store.freeShippingCents)}</span>
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-1 justify-self-start">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Abrir menu"
            onClick={() => setMenu(true)}
          >
            <Menu />
          </Button>
          <a
            href={store.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram da ${store.name}`}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "hidden lg:inline-flex")}
          >
            <InstagramIcon className="size-4" />
          </a>
        </div>
        <Link href="/" className="px-2 text-center">
          <span className="block text-xs tracking-[0.28em] text-muted-foreground uppercase sm:tracking-[0.32em]">
            {store.tagline}
          </span>
          <span className="font-heading mt-1 block text-[1.65rem] leading-none font-normal whitespace-nowrap text-primary italic sm:text-[1.75rem]">
            use semelle
          </span>
        </Link>
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Buscar"
            onClick={() => setSearchOpen(true)}
          >
            <Search />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            aria-label="Abrir sacola"
            onClick={() => setOpen(true)}
          >
            <ShoppingBag />
            {ready && count > 0 ? (
              <span className="absolute top-0.5 right-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-xs leading-none text-primary-foreground">
                {count}
              </span>
            ) : null}
          </Button>
        </div>
      </div>
      <nav className="mx-auto hidden max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-6 pb-3 lg:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-xs tracking-[0.18em] text-foreground uppercase hover:text-primary"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <Sheet open={menu} onOpenChange={setMenu}>
        <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-xs">
          <SheetHeader>
            <SheetTitle className="font-heading text-2xl font-normal italic">use semelle</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-1 px-4 pb-8">
            <Link href="/produtos" onClick={() => setMenu(false)} className="border-b border-border py-3 text-lg">
              Coleção
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/produtos?categoria=${category.id}`}
                onClick={() => setMenu(false)}
                className="border-b border-border py-3 text-lg"
              >
                {category.name}
              </Link>
            ))}
            <Link href="/sobre" onClick={() => setMenu(false)} className="border-b border-border py-3 text-lg">
              A loja
            </Link>
            <Link href="/contato" onClick={() => setMenu(false)} className="border-b border-border py-3 text-lg">
              Contato
            </Link>
            <Link href="/trocas" onClick={() => setMenu(false)} className="border-b border-border py-3 text-lg">
              Trocas
            </Link>
          </nav>
        </SheetContent>
      </Sheet>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="max-h-[85dvh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Buscar um par</DialogTitle>
          </DialogHeader>
          <Input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Scarpin, Vizzano, papete..."
            className="h-11"
            aria-label="Buscar produtos"
          />
          <ul className="max-h-80 space-y-1 overflow-y-auto">
            {results.length === 0 ? (
              <li className="px-1 py-6 text-sm text-muted-foreground">
                Nenhum par com “{query}”. Tente a marca ou o modelo.
              </li>
            ) : (
              results.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/produtos/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 hover:bg-muted"
                  >
                    <span>
                      <span className="block text-sm">{product.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {product.brand}
                      </span>
                    </span>
                    <PriceTag price={product.price} compareAt={product.compareAt} />
                  </Link>
                </li>
              ))
            )}
          </ul>
        </DialogContent>
      </Dialog>
    </header>
  )
}
