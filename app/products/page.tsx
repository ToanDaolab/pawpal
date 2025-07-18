"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Grid3X3, List, Star, Sparkles, ArrowRight, Loader2, ChevronLeft, ChevronRight } from "lucide-react"
import { Header } from "@/components/header"
import { getStoredLanguage, t, type Language } from "@/lib/i18n"
import { Chatbot } from "@/components/chatbot/chatbot"

// Show Pet 1, Pet 2, Pet 3, Pet 4, Pet 5, Pet 6, Pet 7, and Pet 8 with real images
const pets = [
  {
    id: 1,
    name: "Shadow Cat",
    type: "Mèo",
    breed: "Mèo đen",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/istockphoto-485193268-612x612.jpg-upNx3qnoPDRrqBboKR0mxc2ELvggNi.jpeg",
    description: "elegantBlackCat",
    price: "tryOnAvailable",
  },
  {
    id: 2,
    name: "Buddy Bulldog",
    type: "Chó",
    breed: "Chó Bulldog Anh",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-NdwG47e87YH4NjiPDekjqRMj30UqOR.avif",
    description: "friendlyBulldog",
    price: "tryOnAvailable",
  },
  {
    id: 3,
    name: "Midnight Cat",
    type: "Mèo",
    breed: "Mèo đen",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.jpg-VkYIghqmFQsvhSQmCi5beVNr0K0khE.jpeg",
    description: "mysteriousBlackCat",
    price: "tryOnAvailable",
  },
  {
    id: 4,
    name: "Charlie Beagle",
    type: "Chó",
    breed: "Chó Beagle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8.jpg-U0BFLZx82ki66pvNsBPAV1greNFCfz.jpeg",
    description: "playfulBeagle",
    price: "tryOnAvailable",
  },
  {
    id: 5,
    name: "Luna Ragdoll",
    type: "Mèo",
    breed: "Mèo Ragdoll",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7DnVd3zPubW0TPelytWNybsSzpsTEl.png",
    description: "fluffyRagdoll",
    price: "tryOnAvailable",
  },
  {
    id: 6,
    name: "Coco Poodle",
    type: "Chó",
    breed: "Chó Poodle",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BiSPk0wr5OGJpDIVBL2DUrhI03WoUT.png",
    description: "adorablePoodle",
    price: "tryOnAvailable",
  },
  {
    id: 7,
    name: "Whiskers Tabby",
    type: "Mèo",
    breed: "Mèo Tabby",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2FAXHQUQwRsFSeTK7zPQXBjRPUzJeb.png",
    description: "beautifulTabby",
    price: "tryOnAvailable",
  },
  {
    id: 8,
    name: "Rusty Terrier",
    type: "Chó",
    breed: "Chó Jack Russell Terrier",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pV4ohfeJ9Dc0nGlQWnLb38eWxnyaap.png",
    description: "energeticTerrier",
    price: "tryOnAvailable",
  },
]

// Include clothes with real images for all 8 pets
const clothesData = {
  1: [
    {
      id: 11,
      name: "Áo vest xám trang trọng",
      price: 34.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.1-C7cvgf7PMCdazZFJjPwXIBRR0ZNQr4.png",
      category: "Trang phục trang trọng",
      petId: 1,
    },
    {
      id: 12,
      name: "Áo thun thuyền buồm",
      price: 19.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.1-K3GNhb3zzLcmzFpNzfrrnN0o61fXg6.png",
      category: "Áo thun",
      petId: 1,
    },
    {
      id: 13,
      name: "Áo thun pháo hoa nhỏ",
      price: 18.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.1-yS2gKcovyxEeEJ54B6lK2DDM7Lyhh7.png",
      category: "Áo thun",
      petId: 1,
    },
    {
      id: 14,
      name: "Áo thun thỏ hồng sọc",
      price: 17.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.1-FmQIApvj28B8zTTODBxqTnaj9DiG0L.png",
      category: "Áo thun",
      petId: 1,
    },
    {
      id: 15,
      name: "Áo thun chấm bi cầu vồng",
      price: 16.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.1-Vvw9bTCMbQp3aPtO1WDnvyfRlKmW9H.png",
      category: "Áo thun",
      petId: 1,
    },
    {
      id: 16,
      name: "Váy hoa hồng",
      price: 29.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.1-NkVlrR4oMkeJ929hv4sJcAfyR0WHbK.png",
      category: "Váy",
      petId: 1,
    },
    {
      id: 17,
      name: "Váy họa tiết lá xanh",
      price: 28.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.2.jpg-GzBLj6jAp58Zp36Y8Gm5glva1jwOgX.png",
      category: "Váy",
      petId: 1,
    },
    {
      id: 18,
      name: "Váy hoa đen thanh lịch",
      price: 32.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8.1-Q4XSw0UFABMxMhriWW6ouGgXrwlssH.png",
      category: "Váy",
      petId: 1,
    },
  ],
  2: [
    {
      id: 21,
      name: "Yếm jean",
      price: 39.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.1.jpg-1tzy3TVeEePuKxuoIH6EJuTgw4qEoq.jpeg",
      category: "Yếm",
      petId: 2,
    },
    {
      id: 22,
      name: "Áo Hawaii xanh navy",
      price: 24.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.1-9bPhp9c42ndrChC6IAdAsoa3p8TUq9.png",
      category: "Áo Hawaii",
      petId: 2,
    },
    {
      id: 23,
      name: "Áo Hawaii xanh dương",
      price: 24.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.1-xXWKdq9sSYJFBAgmnPstX1Piv3DKo5.png",
      category: "Áo Hawaii",
      petId: 2,
    },
    {
      id: 24,
      name: "Áo Hawaii kem",
      price: 24.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.1-Wf6nYbOGlADcavBGRdivmcVBTO9bx9.png",
      category: "Áo Hawaii",
      petId: 2,
    },
    {
      id: 25,
      name: "Áo hoa dâm bụt nhiệt đới",
      price: 26.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.1-jibefnBbyqoIDUzoNZAaEU57XXH6Pq.png",
      category: "Áo Hawaii",
      petId: 2,
    },
    {
      id: 26,
      name: "Yếm gấu teddy",
      price: 32.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.1-uG5TqmL5w5XXDpeumDialkRwWIWo5L.png",
      category: "Yếm",
      petId: 2,
    },
  ],
  3: [
    {
      id: 31,
      name: "Áo dây cam quýt",
      price: 22.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.1-ydSgyJ1ZULI2MDe9MrL8tVKgUEyBYs.png",
      category: "Áo dây",
      petId: 3,
    },
    {
      id: 32,
      name: "Áo nỉ hoa hồng",
      price: 28.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.1.jpg-UKMyTFizZZdJiIhAf1zeLh1HzGZKge.jpeg",
      category: "Áo nỉ",
      petId: 3,
    },
    {
      id: 33,
      name: "Áo len trái tim hồng",
      price: 26.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.1-VwRHGFH3KeCVQtIKT0cnCqtLR3OuVM.png",
      category: "Áo len",
      petId: 3,
    },
    {
      id: 34,
      name: "Áo thể thao",
      price: 24.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.1.jpg-Ha6wwvyjgKOlVQ0ArYi3VybWUNLkiV.jpeg",
      category: "Áo thể thao",
      petId: 3,
    },
    {
      id: 35,
      name: "Áo len hồng Fairisle",
      price: 32.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.1.jpg-Z1yaNNXbbvPsVmK5PsADR0WzrOM0x9.jpeg",
      category: "Áo len",
      petId: 3,
    },
    {
      id: 36,
      name: "Áo len họa tiết trái tim xám",
      price: 29.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.1-xMAIlg2NbBojJF9smWV0VzLrXYR3bC.png",
      category: "Áo len",
      petId: 3,
    },
    {
      id: 37,
      name: "Áo vest trái tim hồng xếp ly",
      price: 27.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.1-BD4a2DHju077bB7r1VXqeHp1bpMmTb.webp",
      category: "Áo vest",
      petId: 3,
    },
    {
      id: 38,
      name: "Áo vest cam quýt",
      price: 25.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8.1-DffLtrvtUTBTSXxIaqDERGbNShlg1Y.png",
      category: "Áo vest",
      petId: 3,
    },
  ],
  4: [
    {
      id: 41,
      name: "Áo vest lót bông xanh navy",
      price: 32.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.1.jpg-QqOOhg9ioI1E9eu4tCZkv7qKWhRCDM.jpeg",
      category: "Áo vest mùa đông",
      petId: 4,
    },
    {
      id: 42,
      name: "Áo vest lót bông olive",
      price: 32.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.1-Sju1ewgSmH3IP11ESK3CWoXUjY8DsZ.webp",
      category: "Áo vest mùa đông",
      petId: 4,
    },
    {
      id: 43,
      name: "Trang phục tuần lộc",
      price: 29.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.1.jpg-zsju7YbWdNjnRicZso6io4bpOLvy7Y.jpeg",
      category: "Trang phục hóa trang",
      petId: 4,
    },
    {
      id: 44,
      name: "Áo vest lót bông tím",
      price: 32.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.1.jpg-sLPAky2jXpQlac20MzAMnSXmGAwaid.jpeg",
      category: "Áo vest mùa đông",
      petId: 4,
    },
    {
      id: 45,
      name: "Đồ ngủ vịt cao su",
      price: 28.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.1.jpg-UtMKZEer4E0JopfrrbVY6MwG4lkfop.jpeg",
      category: "Đồ ngủ",
      petId: 4,
    },
    {
      id: 46,
      name: "Bộ đồ thể thao xám",
      price: 35.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.1.jpg-Upo8kjlsBagwSoRjFh46Qb00iFjrwE.jpeg",
      category: "Bộ đồ thể thao",
      petId: 4,
    },
    {
      id: 47,
      name: "Áo hoodie cao cấp",
      price: 49.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.1.jpg-fez0lSgikbbpkI3EWZi0qv9u0dIyaS.jpeg",
      category: "Áo hoodie thiết kế",
      petId: 4,
    },
  ],
  5: [
    {
      id: 51,
      name: "Áo thun dưa chua ngọt",
      price: 21.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-HW9HczTCAN71rsaHrqT1rki5QRjhlL.png",
      category: "Áo thun",
      petId: 5,
    },
    {
      id: 52,
      name: "Áo thun hoa sọc xanh",
      price: 19.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7ZAAJ5Naz5Jl0ASbmnxfq88NqEhhds.png",
      category: "Áo thun",
      petId: 5,
    },
    {
      id: 53,
      name: "Áo thun sọc cầu vồng",
      price: 23.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6KSSYpGYptaTfUYun3VnnOZnyQDVPQ.png",
      category: "Áo thun",
      petId: 5,
    },
    {
      id: 54,
      name: "Áo len xám đan cáp",
      price: 34.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-zUNuhqBaukAu8dkMUVWUMlgoZ2K2s8.png",
      category: "Áo len",
      petId: 5,
    },
  ],
  6: [
    {
      id: 61,
      name: "Áo thun họa tiết ngựa",
      price: 20.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Y3wIjlXFY7yJexxo1Iwxnqd3933vB7.png",
      category: "Áo thun",
      petId: 6,
    },
    {
      id: 62,
      name: "Áo thun Mr. Cool kính râm",
      price: 18.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Apr6fnL0OKMnx20Hj9yCEjGFXOSwbs.png",
      category: "Áo thun",
      petId: 6,
    },
    {
      id: 63,
      name: "Áo thun Uncle Sam yêu nước",
      price: 22.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-you3fWZD7aSvnSD3oXvizj5TlbMpbW.png",
      category: "Áo thun",
      petId: 6,
    },
    {
      id: 64,
      name: "Áo thun 'Con cưng của mẹ'",
      price: 17.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Y4bTMGvDMsTUlhzMm3W40FST6MOsWp.png",
      category: "Áo thun",
      petId: 6,
    },
  ],
  7: [
    {
      id: 71,
      name: "Áo vest chuột và phô mai",
      price: 19.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-7myfZHuvMQeEPvIuZFYS0CXpgcsarK.png",
      category: "Áo vest",
      petId: 7,
    },
    {
      id: 72,
      name: "Áo hoodie hoa hồng",
      price: 26.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-2C3HJcybzywmEQWIe7d2cqBkoq8Los.png",
      category: "Áo hoodie",
      petId: 7,
    },
    {
      id: 73,
      name: "Khăn bandana sao yêu nước",
      price: 15.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9YsB1xjIEe2aixqJgYI5tsomTayjWg.png",
      category: "Khăn bandana",
      petId: 7,
    },
    {
      id: 74,
      name: "Áo sơ mi chấm bi san hô",
      price: 22.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-FbV550IroNCMAn3Yrcl214V6xIM9JD.png",
      category: "Áo sơ mi",
      petId: 7,
    },
    {
      id: 75,
      name: "Áo sơ mi chấm bi xanh sage",
      price: 22.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0Qj9L9wjTWL012J2S0B8rEjTAu3Vrq.png",
      category: "Áo sơ mi",
      petId: 7,
    },
  ],
  8: [
    {
      id: 81,
      name: "Áo bóng chày số 100",
      price: 24.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Xtm5B81jqlGZ5wErsBs3ZSEJzNg9iT.png",
      category: "Áo thể thao",
      petId: 8,
    },
    {
      id: 82,
      name: "Áo thun cờ Mỹ",
      price: 18.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hpAXwvfWl0UYWndTRdzbaL3jprGyGU.png",
      category: "Áo thun",
      petId: 8,
    },
    {
      id: 83,
      name: "Áo phao an toàn",
      price: 32.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-8EHWiOaMPhG1gkQybZNRwfOdhffoTR.png",
      category: "Áo an toàn",
      petId: 8,
    },
    {
      id: 84,
      name: "Bộ đồ mưa xám",
      price: 28.99,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tAWQ3hAepMk7rbCSHfvFO87GAB1Fcq.png",
      category: "Đồ mưa",
      petId: 8,
    },
  ],
}

// Results mapping with real try-on images for all 8 pets
const results = {
  // Pet 1 results
  "1-11": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.2.jpg-Pm3wGJS2AWDK2eHP9EzdnEZS1ReT32.png",
  "1-12": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.2.jpg-vaLPura1KQAZhYCbJImXe7xBBJzAAH.png",
  "1-13": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.2.jpg-yVMqgB90trF6Ha4nKmljk5t5t1EU1O.png",
  "1-14": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.2.jpg-WxXNpHsDtoiElXJWIj99ry18lMg4vq.png",
  "1-15": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.2.jpg-AdxM3OMoKha3NohicafWHm4Od2Xyrh.png",
  "1-16": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.2.jpg-rkETJgQWe2mKw1mvFJ4821nHtcXcT7.png",
  "1-17": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.2.jpg-GzBLj6jAp58Zp36Y8Gm5glva1jwOgX.png",
  "1-18": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8.2.jpg-EabU1EHBhhqCP6bd0YFNvwAISo2TVp.png",
  // Pet 2 results
  "2-21": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.2.jpg-gQnOGasCAgVFv5Mx3aRiyxoiQlGgwq.png",
  "2-22": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.2.jpg-kb3LSuTBfvqSZbt2yyVuRXkhrDGTtn.png",
  "2-23": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.2.jpg-uRVb9w9NalDjN30IhkZz6fxlrn0DTg.png",
  "2-24": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.2.jpg-ZlLa28QxuvmDtKsPBbl96MQjl14En5.png",
  "2-25": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.2.jpg-kb3LSuTBfvqSZbt2yyVuRXkhrDGTtn.png",
  "2-26": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.2.jpg-gf0SfFVDSVtP1sM52Qc7rPb1pdqFEV.png",
  // Pet 3 results
  "3-31": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.2.jpg-ehNWGaIMOgWOBNHtL20LZiqKl04roh.png",
  "3-32": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.2.jpg-1qNbM9Dil9y3nU6oNXBVQX6MljxAJp.png",
  "3-33": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.2.jpg-T6jjdx0Sw1Bzpg4sgXivbqlrl2AAM1.png",
  "3-34": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.2.jpg-niRGOIh3xj8RswFPOHP3D6eG53KPkX.png",
  "3-35": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.2.jpg-3lAWpJvD07hPH1bZ46ZEarup2geSEy.png",
  "3-36": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.2.jpg-n8mFFSM5ISBVKJk66ljsQP37J8ZUtU.png",
  "3-37": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.2.jpg-Ft4D5B6I4WGZdrIE7nrMYiSQogUF3R.png",
  "3-38": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8.2.jpg-76903MgrTRcuRIlKnvga6BFOwN32sh.png",
  // Pet 4 results
  "4-41": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/1.2.jpg-XC8dvrICIPczDULr4e3XWONTenRqT5.png",
  "4-42": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/2.2.jpg-Mz1FOxBAnOhTmsjASu2UUo5QdpFlrL.png",
  "4-43": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3.2.jpg-aOSAATErkXbMSUz6rG69OdY2DUkOvW.png",
  "4-44": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/4.2.jpg-XpCDlBhTDAvfMoElv2zFiHJWX71JK1.png",
  "4-45": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/5.2-jWl27TbTLj7kZz7A7NZw2mJJc9Uo6Q.png",
  "4-46": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6.2-gxW6WnoGRIpgzESv8HNsLqeO4RD37y.png",
  "4-47": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7.2.jpg-JC4NwkwTQdLIRnJgFbYchvSXEYwho6.png",
  // Pet 5 results
  "5-51": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-0jeIIkGTU8Inod97q6veoIzkWV4O1W.png",
  "5-52": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-wPWfCM2X7vJEDtVisn4S0ZIvRjUetf.png",
  "5-53": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-6KSSYpGYptaTfUYun3VnnOZnyQDVPQ.png",
  "5-54": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-EQW5cCLqVGQZGSLSeoJd9ALHmnIyf4.png",
  // Pet 6 results
  "6-61": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-pQHnscMjR4xI7NLYJfeXeRxJMZUtfg.png",
  "6-62": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Apr6fnL0OKMnx20Hj9yCEjGFXOSwbs.png",
  "6-63": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-you3fWZD7aSvnSD3oXvizj5TlbMpbW.png",
  "6-64": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Y4bTMGvDMsTUlhzMm3W40FST6MOsWp.png",
  // Pet 7 results
  "7-71": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-sRCQg72k23ZPbo9xQBTU4OSiaskDzP.png",
  "7-72": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-G0igirk1jDmRL7RtUquZYPMWL3FCOD.png",
  "7-73": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-CiPaZOiIHoUhBi8IPARuUVSTqL4e8L.png",
  "7-74": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1xqs7o3aQ67bRM4fv6pZ5BM73ZL8LE.png",
  "7-75": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Scpg9a3mVL0gHAnfUTzNUcg5K1viEZ.png",
  // Pet 8 results
  "8-81": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-u5d3ERuJpDh05PamBDVoNvJu3Sum1G.png",
  "8-82": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-u5d3ERuJpDh05PamBDVoNvJu3Sum1G.png",
  "8-83": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-9EwDQhT5OSblN4Gsh2pUtbHReLlkpz.png",
  "8-84": "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-tAWQ3hAepMk7rbCSHfvFO87GAB1Fcq.png",
}

// Shopee links mapping for each clothing item
const shopeeLinks = {
  // Cat clothing links
  11: "https://s.shopee.vn/VvX9i2RHd", // Áo vest xám trang trọng
  12: "https://s.shopee.vn/zGYnXhGs", // Áo thun thuyền buồm
  13: "https://s.shopee.vn/8paf53itqX", // Áo thun pháo hoa nhỏ
  14: "https://s.shopee.vn/6ppahTwtCW", // Áo thun thỏ hồng sọc
  15: "https://s.shopee.vn/AKPSrwIUqD", // Áo thun chấm bi cầu vồng
  16: "https://s.shopee.vn/3LFiX5nHIu", // Váy hoa hồng
  17: "https://s.shopee.vn/9pTCH5Ys2H", // Váy họa tiết lá xanh
  18: "https://s.shopee.vn/7fOhh7IF29", // Váy hoa đen thanh lịch
  31: "https://s.shopee.vn/3fsYvvBUGM", // Áo dây cam quýt
  32: "https://s.shopee.vn/AA62fsz7nk", // Áo nỉ hoa hồng
  33: "https://s.shopee.vn/7090u9uWg9", // Áo len trái tim hồng
  34: "https://s.shopee.vn/60GTiMThLA", // Áo thể thao
  35: "https://s.shopee.vn/Lc6xxp0Jn", // Áo len hồng Fairisle
  36: "https://s.shopee.vn/7KlrIqRs1C", // Áo len họa tiết trái tim xám
  37: "https://s.shopee.vn/8fHEtKlDSX", // Áo vest trái tim hồng xếp ly
  38: "https://s.shopee.vn/9UqLsvyN1s", // Áo vest cam quýt
  51: "https://s.shopee.vn/1qQuks1nJe", // Áo thun dưa chua ngọt
  52: "https://s.shopee.vn/BIglouGFY", // Áo thun hoa sọc xanh
  53: "https://s.shopee.vn/3LFiXe44DF", // Áo thun sọc cầu vồng
  54: "https://s.shopee.vn/6KtK7DMVW4", // Áo len xám đan cáp
  71: "https://s.shopee.vn/2VgbYFkyR9", // Áo vest chuột và phô mai
  72: "https://s.shopee.vn/BIglzFJW4", // Áo hoodie hoa hồng
  73: "https://s.shopee.vn/1g7UYmZ7ob", // Khăn bandana sao yêu nước
  74: "https://s.shopee.vn/9KWvgsWKxL", // Áo sơ mi chấm bi san hô
  75: "https://s.shopee.vn/1LUeAC26hR", // Áo sơ mi chấm bi xanh sage

  // Dog clothing links
  21: "https://s.shopee.vn/4fl67RkLpe", // Yếm jean
  22: "https://s.shopee.vn/2g01jmaRXT", // Áo Hawaii xanh navy
  23: "https://s.shopee.vn/AUit4C8lJ4", // Áo Hawaii xanh dương
  24: "https://s.shopee.vn/3qBz7x0KLD", // Áo Hawaii kem
  25: "https://s.shopee.vn/6AZtuGqm2h", // Áo hoa dâm bụt nhiệt đới
  26: "https://s.shopee.vn/3LFiX5nHIu", // Yếm gấu teddy
  41: "https://s.shopee.vn/50NwWAKFuw", // Áo vest lót bông xanh navy
  42: "https://s.shopee.vn/3AwIKoHpF0", // Áo vest lót bông olive
  43: "https://s.shopee.vn/3qBz832AKb", // Trang phục tuần lộc
  44: "https://s.shopee.vn/AA62fsz7nk", // Áo vest lót bông tím
  45: "https://s.shopee.vn/Lc6xq5i4W", // Đồ ngủ vịt cao su
  46: "https://s.shopee.vn/qYNYoSEkS", // Bộ đồ thể thao xám
  47: "https://s.shopee.vn/6AZtuegwRe", // Áo hoodie cao cấp
  61: "https://s.shopee.vn/60GTiMThLA", // Áo thun họa tiết ngựa
  62: "https://s.shopee.vn/Lc6xxp0Jn", // Áo thun Mr. Cool kính râm
  63: "https://s.shopee.vn/9ADVUEP5ou", // Áo thun Uncle Sam yêu nước
  64: "https://s.shopee.vn/60GTiRv6Lk", // Áo thun 'Con cưng của mẹ'
  81: "https://s.shopee.vn/3fsYwAeYad", // Áo bóng chày số 100
  82: "https://s.shopee.vn/Lc6y3HmZY", // Áo thun cờ Mỹ
  83: "https://s.shopee.vn/9f9m5DUr1o", // Áo phao an toàn
  84: "https://s.shopee.vn/5L0mvGRUZO", // Bộ đồ mưa xám
}

const otherProducts = [
  {
    id: 4,
    name: "Cổ áo nơ",
    price: 9.99,
    rating: 4.3,
    reviews: 156,
    category: "Phụ kiện",
    petType: "Cả hai",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Áo khoác mùa đông",
    price: 29.99,
    rating: 4.6,
    reviews: 89,
    category: "Quần áo",
    petType: "Chó",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
  },
]

const handleAddToCart = (clothingId: number) => {
  const shopeeLink = shopeeLinks[clothingId as keyof typeof shopeeLinks]
  if (shopeeLink) {
    window.open(shopeeLink, "_blank", "noopener,noreferrer")
  } else {
    // Fallback to a general Shopee search if no specific link found
    window.open("https://shopee.vn/search?keyword=quần%20áo%20thú%20cưng", "_blank", "noopener,noreferrer")
  }
}

export default function ProductsPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedPet, setSelectedPet] = useState<number | null>(null)
  const [selectedClothing, setSelectedClothing] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const [lang, setLang] = useState<Language>("vi")

  // Pagination states
  const [petPage, setPetPage] = useState(1)
  const [clothesPage, setClothesPage] = useState(1)

  const PETS_PER_PAGE = 8
  const CLOTHES_PER_PAGE = 5

  const tryOnRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setLang(getStoredLanguage())
  }, [])

  // Get available clothes for selected pet with pagination
  const availableClothes = selectedPet ? clothesData[selectedPet as keyof typeof clothesData] || [] : []
  const totalClothesPages = Math.ceil(availableClothes.length / CLOTHES_PER_PAGE)
  const paginatedClothes = availableClothes.slice((clothesPage - 1) * CLOTHES_PER_PAGE, clothesPage * CLOTHES_PER_PAGE)

  // Paginated pets
  const totalPetPages = Math.ceil(pets.length / PETS_PER_PAGE)
  const paginatedPets = pets.slice((petPage - 1) * PETS_PER_PAGE, petPage * PETS_PER_PAGE)

  // Get result image
  const getResultImage = () => {
    if (selectedPet && selectedClothing) {
      const key = `${selectedPet}-${selectedClothing}`
      return results[key as keyof typeof results] || pets.find((p) => p.id === selectedPet)?.image
    }
    return pets.find((p) => p.id === selectedPet)?.image
  }

  // Auto-loading function with increased time to 5-7 seconds
  const startAutoLoading = () => {
    setIsLoading(true)
    setLoadingProgress(0)
    setShowResult(false)

    // Increased loading time between 5-7 seconds
    const loadingTime = Math.random() * 2000 + 5000 // 5000-7000ms
    const steps = [
      { progress: 15, message: t("analyzingPet", lang) },
      { progress: 35, message: t("processingClothing", lang) },
      { progress: 55, message: t("generatingAI", lang) },
      { progress: 75, message: t("applyingFit", lang) },
      { progress: 90, message: t("finalizingResult", lang) },
      { progress: 100, message: t("complete", lang) },
    ]

    let currentStep = 0
    const stepInterval = loadingTime / steps.length

    const progressInterval = setInterval(() => {
      if (currentStep < steps.length) {
        setLoadingProgress(steps[currentStep].progress)
        currentStep++
      } else {
        clearInterval(progressInterval)
        setIsLoading(false)
        setShowResult(true)
      }
    }, stepInterval)
  }

  // Handle clothing selection - always hide result immediately and start loading
  const handleClothingSelect = (clothingId: number) => {
    // Immediately hide result and reset states
    setShowResult(false)
    setLoadingProgress(0)
    setIsLoading(false)

    // Set the selected clothing
    setSelectedClothing(clothingId)

    // Start loading immediately without any delay
    startAutoLoading()
  }

  const handlePetSelect = (petId: number) => {
    // Reset states
    setSelectedPet(petId)
    setSelectedClothing(null)
    setShowResult(false)
    setLoadingProgress(0)
    setIsLoading(false)
    setClothesPage(1) // Reset clothes pagination when selecting new pet

    // Scroll to try-on section
    setTimeout(() => {
      tryOnRef.current?.scrollIntoView({ behavior: "smooth" })

      // After scroll, auto-select first clothing and start loading
      setTimeout(() => {
        const firstClothing = clothesData[petId as keyof typeof clothesData]?.[0]
        if (firstClothing) {
          setSelectedClothing(firstClothing.id)
          // Start loading after a brief delay
          setTimeout(() => {
            startAutoLoading()
          }, 500)
        }
      }, 800) // Wait for scroll to complete
    }, 100)
  }

  const resetSelection = () => {
    setSelectedPet(null)
    setSelectedClothing(null)
    setShowResult(false)
    setLoadingProgress(0)
    setIsLoading(false)
    setPetPage(1)
    setClothesPage(1)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
      />
    ))
  }

  // Pagination component
  const PaginationControls = ({
    currentPage,
    totalPages,
    onPageChange,
    label,
  }: {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
    label: string
  }) => {
    if (totalPages <= 1) return null

    return (
      <div className="flex items-center justify-center space-x-2 mt-4">
        <Button variant="outline" size="sm" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <span className="text-sm text-gray-600">
          {currentPage} / {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t("virtualTryOn", lang)}</h1>
          <p className="text-gray-600">{t("virtualTryOnDesc", lang)}</p>
        </div>

        {/* Featured Try-On Pets */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              <Sparkles className="inline w-6 h-6 mr-2 text-purple-500" />
              {t("aiTryOnAvailable", lang)}
            </h2>
            <Badge className="bg-purple-100 text-purple-700">{t("petModelsAvailable", lang)}</Badge>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6 justify-items-center max-w-full mx-auto">
            {paginatedPets.map((pet) => (
              <Card
                key={pet.id}
                className="group hover:shadow-xl transition-all duration-300 cursor-pointer w-full max-w-sm"
                onClick={() => handlePetSelect(pet.id)}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={pet.image || "/placeholder.svg"}
                      alt={pet.name}
                      width={400}
                      height={400}
                      className="w-full h-80 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-3 left-3 bg-purple-500 text-white">
                      <Sparkles className="w-3 h-3 mr-1" />
                      AI {t("tryOnClothes", lang)}
                    </Badge>
                    <Badge className="absolute top-3 right-3 bg-blue-500 text-white">{pet.type}</Badge>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-t-lg flex items-center justify-center">
                      <Button className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white text-blue-600 hover:bg-gray-100">
                        {t("tryOnClothes", lang)}
                      </Button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-1">{pet.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{t(pet.description, lang)}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-purple-600 font-medium">{t(pet.price, lang)}</span>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        {t("startTryOn", lang)}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pet Pagination */}
          <PaginationControls currentPage={petPage} totalPages={totalPetPages} onPageChange={setPetPage} label="Pets" />
        </div>

        {/* Virtual Try-On Section */}
        <div ref={tryOnRef} className="mb-12 bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{t("petVirtualTryOn", lang)}</h2>
            <p className="text-gray-600">{t("aiPoweredVisualization", lang)}</p>
          </div>

          {/* Progress Steps */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              <div className={`flex items-center space-x-2 ${selectedPet ? "text-blue-600" : "text-gray-400"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedPet ? "bg-blue-600 text-white" : "bg-gray-200"}`}
                >
                  1
                </div>
                <span className="font-medium">{t("choosePet", lang)}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
              <div className={`flex items-center space-x-2 ${selectedClothing ? "text-blue-600" : "text-gray-400"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedClothing ? "bg-blue-600 text-white" : "bg-gray-200"}`}
                >
                  2
                </div>
                <span className="font-medium">{t("selectClothes", lang)}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400" />
              <div className={`flex items-center space-x-2 ${showResult ? "text-blue-600" : "text-gray-400"}`}>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${showResult ? "bg-blue-600 text-white" : "bg-gray-200"}`}
                >
                  3
                </div>
                <span className="font-medium">{t("aiResult", lang)}</span>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Step 1: Choose Pet */}
            <div>
              <h3 className="text-xl font-bold mb-4">{t("chooseYourPet", lang)}</h3>
              <div className="space-y-3">
                {paginatedPets.map((pet) => (
                  <Card
                    key={pet.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedPet === pet.id ? "ring-2 ring-blue-500 bg-blue-50" : ""
                    }`}
                    onClick={() => handlePetSelect(pet.id)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center space-x-3">
                        <Image
                          src={pet.image || "/placeholder.svg"}
                          alt={pet.name}
                          width={60}
                          height={60}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{pet.name}</h4>
                          <p className="text-gray-600 text-xs">{pet.breed}</p>
                          <Badge variant="secondary" className="mt-1 text-xs">
                            {pet.type}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Pet Pagination in Step 1 */}
              <PaginationControls
                currentPage={petPage}
                totalPages={totalPetPages}
                onPageChange={setPetPage}
                label="Pets"
              />
            </div>

            {/* Step 2: Select Clothes */}
            <div>
              <h3 className="text-xl font-bold mb-4">{t("selectClothing", lang)}</h3>
              {!selectedPet ? (
                <div className="text-center py-8 text-gray-500">
                  <p>{t("pleasSelectPet", lang)}</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {paginatedClothes.map((clothing) => (
                      <Card
                        key={clothing.id}
                        className={`cursor-pointer transition-all hover:shadow-md ${
                          selectedClothing === clothing.id ? "ring-2 ring-blue-500 bg-blue-50" : ""
                        }`}
                        onClick={() => handleClothingSelect(clothing.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-4">
                            <Image
                              src={clothing.image || "/placeholder.svg"}
                              alt={clothing.name}
                              width={80}
                              height={80}
                              className="w-20 h-20 rounded-lg object-cover bg-white"
                            />
                            <div>
                              <h4 className="font-semibold">{clothing.name}</h4>
                              <p className="text-blue-600 font-bold">${clothing.price}</p>
                              <Badge variant="outline" className="mt-1 text-xs">
                                {clothing.category}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Clothes Pagination */}
                  <PaginationControls
                    currentPage={clothesPage}
                    totalPages={totalClothesPages}
                    onPageChange={setClothesPage}
                    label="Clothes"
                  />
                </>
              )}
            </div>

            {/* Step 3: AI Result */}
            <div>
              <h3 className="text-xl font-bold mb-4">{t("aiResultStep", lang)}</h3>
              <Card className="bg-gradient-to-br from-blue-50 to-purple-50">
                <CardContent className="p-6">
                  <div className="aspect-square bg-white rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
                    {isLoading ? (
                      <div className="text-center">
                        <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${loadingProgress}%` }}
                          ></div>
                        </div>
                        <p className="text-sm text-gray-600">
                          {loadingProgress}% {t("complete", lang)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {loadingProgress < 20
                            ? t("analyzingPet", lang)
                            : loadingProgress < 40
                              ? t("processingClothing", lang)
                              : loadingProgress < 60
                                ? t("generatingAI", lang)
                                : loadingProgress < 80
                                  ? t("applyingFit", lang)
                                  : loadingProgress < 95
                                    ? t("finalizingResult", lang)
                                    : t("complete", lang)}
                        </p>
                      </div>
                    ) : (
                      <Image
                        src={getResultImage() || "/placeholder.svg"}
                        alt="Try-on result"
                        width={300}
                        height={300}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    )}
                  </div>

                  {selectedPet && selectedClothing ? (
                    <div className="text-center space-y-3">
                      <p className="text-sm text-gray-600">
                        {pets.find((p) => p.id === selectedPet)?.name} {t("wearing", lang)}{" "}
                        {availableClothes.find((c) => c.id === selectedClothing)?.name}
                      </p>

                      {showResult ? (
                        <div className="space-y-2">
                          <p className="text-green-600 font-medium">{t("aiGenerationComplete", lang)}</p>
                          <Button
                            className="w-full bg-blue-600 hover:bg-blue-700"
                            onClick={() => handleAddToCart(selectedClothing)}
                          >
                            {t("addToCart", lang)} - ${availableClothes.find((c) => c.id === selectedClothing)?.price}
                          </Button>
                          <Button variant="outline" onClick={resetSelection} className="w-full bg-transparent">
                            {t("tryAnotherCombination", lang)}
                          </Button>
                        </div>
                      ) : isLoading ? (
                        <p className="text-blue-600 font-medium">{t("aiGenerating", lang)}</p>
                      ) : (
                        <p className="text-gray-500 text-sm">{t("readyToGenerate", lang)}</p>
                      )}
                    </div>
                  ) : (
                    <p className="text-center text-gray-500 text-sm">{t("selectPetToStart", lang)}</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Other Products */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">{t("otherProducts", lang)}</h2>
            <div className="flex border rounded-md">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid3X3 className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
            {otherProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-200 w-full max-w-sm">
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-sm mb-2">{product.name}</h3>
                    <div className="flex items-center mb-2">
                      <div className="flex items-center mr-2">{renderStars(product.rating)}</div>
                      <span className="text-xs text-gray-500">({product.reviews})</span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-blue-600">${product.price}</span>
                      <Badge variant="secondary" className="text-xs">
                        {product.petType}
                      </Badge>
                    </div>
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700"
                      size="sm"
                      onClick={() => {
                        // For other products, open general Shopee search
                        window.open(
                          "https://shopee.vn/search?keyword=quần%20áo%20thú%20cưng",
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }}
                    >
                      {t("addToCart", lang)}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Chatbot */}
        <Chatbot />
      </div>
    </div>
  )
}
