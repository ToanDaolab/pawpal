"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Shield, Award, Facebook, Instagram, Youtube } from "lucide-react"
import { Header } from "@/components/header"
import { getStoredLanguage, t, type Language } from "@/lib/i18n"
import { Chatbot } from "@/components/chatbot/chatbot"

export default function HomePage() {
  const [lang, setLang] = useState<Language>("vi")

  useEffect(() => {
    setLang(getStoredLanguage())
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[500px] bg-gradient-to-r from-blue-600 to-blue-500">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <Image
          src="https://sjc.microlink.io/u06QwxaobO7-zL8FWN-7nEjRjAutul397MljLANS8JFMlcBBe0FZwQ4qNumVsIG93pcbxdgmv3lrIxe2oy0DYQ.jpeg"
          alt="Pet fashion background"
          fill
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 flex items-center justify-center text-center text-white">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{t("heroTitle", lang)}</h1>
            <p className="text-lg md:text-xl">{t("heroSubtitle", lang)}</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12 text-blue-600">{t("whyChoose", lang)}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">{t("premiumQuality", lang)}</h3>
              <p className="text-gray-600 text-sm">{t("premiumQualityDesc", lang)}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">{t("stylishDesigns", lang)}</h3>
              <p className="text-gray-600 text-sm">{t("stylishDesignsDesc", lang)}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold mb-2">{t("petSafety", lang)}</h3>
              <p className="text-gray-600 text-sm">{t("petSafetyDesc", lang)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://sjc.microlink.io/EsA9MusrF5ndJTzKusmaDXd7Y1xY0eg3Som-lvtKyihC7N4za9ke7OebYUgE3-Z-fhsuF9fSLa0lEZRrFa_35A.jpeg"
                alt="Happy pet wearing stylish clothes"
                width={400}
                height={400}
                className="rounded-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6 text-blue-600">{t("fashionMeetsComfort", lang)}</h2>
              <p className="text-gray-600 mb-6">{t("fashionDesc", lang)}</p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Link href="/products">{t("shopNow", lang)}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">{t("featuredProducts", lang)}</h2>
            <Button variant="outline" className="bg-white text-blue-600 border-blue-600 hover:bg-blue-50">
              <Link href="/products">{t("viewAll", lang)}</Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                name: "Sweet Pickle Relish Shirt",
                price: "$18.99",
                originalPrice: "$22.99",
                image: "https://pettryon.com/imgs/comparison/clothes-1.png",
              },
              {
                name: "Horse Pattern Shirt",
                price: "$22.99",
                originalPrice: "$26.99",
                image:
                  "https://sjc.microlink.io/jcKxw5-8eM8_AzB0Svuxc36l6d9DoazEDLQQ9wXIg0XS6jyLKoFfl73OklVVQTc4o9ZcOfjtbb3Ej5jw0o7pqg.jpeg",
              },
              {
                name: "Mouse Pattern Vest",
                price: "$19.99",
                originalPrice: "$24.99",
                image:
                  "https://sjc.microlink.io/eqKZ0_tJqOxjSW2qEHeO221504c8EHc38foJIpN4l9YMEvJsb-mZeJvqQe6y6R0iFoOAikkBFWAxbdR6ay1_Sg.jpeg",
              },
              {
                name: "Pink Knitted Sweater",
                price: "$24.99",
                originalPrice: null,
                image:
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-WzUPR7t90EfPO5chdVoo2JOaSuj0Zz.png",
              },
            ].map((product, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={250}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold mb-2 text-sm">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-blue-600 font-bold">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-gray-500 line-through text-sm">{product.originalPrice}</span>
                      )}
                    </div>
                    <Button size="sm" className="w-full bg-blue-600 hover:bg-blue-700">
                      {t("addToCart", lang)}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pet Categories Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-12">{t("shopByPetType", lang)}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: t("forDogs", lang),
                subtitle: t("forDogsDesc", lang),
                image:
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.jpg-cdnK5nqXITpAxfCueKGBlaSvdO3gDW.jpeg",
              },
              {
                title: t("forCats", lang),
                subtitle: t("forCatsDesc", lang),
                image:
                  "https://sjc.microlink.io/u06QwxaobO7-zL8FWN-7nEjRjAutul397MljLANS8JFMlcBBe0FZwQ4qNumVsIG93pcbxdgmv3lrIxe2oy0DYQ.jpeg",
              },
              {
                title: t("accessories", lang),
                subtitle: t("accessoriesDesc", lang),
                image:
                  "https://sjc.microlink.io/QGW2ybzavqKU2CnhImU6QuZEL_8yjl6pwp1H0J0__BRx5uSKKmHbFzTJ6gq5cVJ97ak5SeoVsEmj3kkvRkRVHw.jpeg",
              },
            ].map((category, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className="aspect-square overflow-hidden rounded-lg mb-4">
                  <Image
                    src={category.image || "/placeholder.svg"}
                    alt={category.title}
                    width={400}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm">{category.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Product Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">{t("petBestFriend", lang)}</h2>
              <p className="text-blue-100 mb-6">{t("petBestFriendDesc", lang)}</p>
              <Button className="bg-white text-blue-600 hover:bg-gray-100">
                <Link href="/products">{t("exploreCollection", lang)}</Link>
              </Button>
            </div>
            <div>
              <Image
                src="https://pettryon.com/imgs/comparison/result-1.png"
                alt="Happy pets wearing PawPal clothes"
                width={500}
                height={400}
                className="rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <span className="text-3xl">🐾</span>
              <h2 className="text-3xl font-bold">PawPal</h2>
            </div>
            <p className="text-gray-400">{t("stylishClothes", lang)}</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">{t("about", lang)}</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/about">{t("ourStory", lang)}</Link>
                </li>
                <li>
                  <Link href="/contact">{t("contactUs", lang)}</Link>
                </li>
                <li>
                  <Link href="/careers">{t("careers", lang)}</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{t("products", lang)}</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/products?category=clothing">{t("petClothing", lang)}</Link>
                </li>
                <li>
                  <Link href="/products?category=accessories">{t("accessories", lang)}</Link>
                </li>
                <li>
                  <Link href="/products?category=seasonal">{t("seasonalItems", lang)}</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Hỗ trợ</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/faq">{t("faq", lang)}</Link>
                </li>
                <li>
                  <Link href="/shipping">{t("shippingInfo", lang)}</Link>
                </li>
                <li>
                  <Link href="/returns">{t("returns", lang)}</Link>
                </li>
              </ul>
            </div>
            <div className="flex flex-col items-center">
              <h3 className="font-semibold mb-4">{t("followUs", lang)}</h3>
              <div className="flex justify-center space-x-4">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 PawPal. {t("allRightsReserved", lang)}</p>
          </div>
        </div>
      </footer>

      {/* Chatbot */}
      <Chatbot />
    </div>
  )
}
