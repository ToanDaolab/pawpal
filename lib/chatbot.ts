export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

export interface ChatSession {
  id: string
  messages: ChatMessage[]
  createdAt: Date
}

// Predefined responses and suggestions for pet clothing website
export const chatbotResponses = {
  greeting: {
    vi: [
      "Xin chào! Tôi là PawBot, trợ lý AI của PawPal. Tôi có thể giúp bạn tìm quần áo phù hợp cho thú cưng! 🐾",
      "Chào bạn! Tôi có thể giúp bạn chọn trang phục đẹp cho người bạn lông xù. Bạn cần tư vấn gì?",
      "Xin chào! Chào mừng đến với PawPal. Tôi sẵn sàng giúp bạn tìm quần áo tuyệt vời cho thú cưng!",
      "Hi! Tôi là PawBot. Hãy để tôi giúp bạn tìm những bộ trang phục hoàn hảo cho boss nhà bạn! 🎀",
    ],
    en: [
      "Hello! I'm PawBot, PawPal's AI assistant. I can help you find perfect clothes for your pets! 🐾",
      "Hi there! I can help you choose beautiful outfits for your furry friend. What do you need?",
      "Hello! Welcome to PawPal. I'm ready to help you find amazing clothes for your pets!",
      "Hi! I'm PawBot. Let me help you find the perfect outfits for your furry boss! 🎀",
    ],
  },

  suggestions: {
    vi: [
      "Tôi muốn tìm quần áo cho chó",
      "Quần áo mèo có gì?",
      "Tư vấn size phù hợp",
      "Sản phẩm mới nhất",
      "Thử đồ ảo AI",
      "Chăm sóc quần áo thú cưng",
      "Giá cả sản phẩm",
      "Chính sách đổi trả",
      "Quần áo mùa đông",
      "Phụ kiện thú cưng",
      "Trang phục dự tiệc",
      "Áo mưa cho thú cưng",
      "Giày dép thú cưng",
      "Khuyến mãi hiện tại",
      "Hướng dẫn đo size",
      "Chất liệu an toàn",
    ],
    en: [
      "I want to find clothes for dogs",
      "What cat clothes do you have?",
      "Size recommendation",
      "Latest products",
      "AI virtual try-on",
      "Pet clothing care",
      "Product pricing",
      "Return policy",
      "Winter clothes",
      "Pet accessories",
      "Party outfits",
      "Pet raincoats",
      "Pet shoes",
      "Current promotions",
      "Size guide",
      "Safe materials",
    ],
  },

  responses: {
    vi: {
      chó: "Chúng tôi có nhiều trang phục tuyệt vời cho chó! Từ áo thun casual đến vest trang trọng, áo hoodie ấm áp và trang phục hóa trang vui nhộn. Bạn muốn xem loại nào? Size chó của bạn là bao nhiêu?",
      mèo: "Bộ sưu tập quần áo mèo của chúng tôi rất đa dạng! Có áo len ấm áp, váy xinh xắn, áo vest thanh lịch và nhiều phụ kiện đáng yêu như nơ cổ và mũ. Mèo nhà bạn thích phong cách nào?",
      size: "Để chọn size phù hợp, bạn cần đo: 1) Chu vi ngực (điểm rộng nhất), 2) Chiều dài lưng (từ cổ đến gốc đuôi), 3) Chu vi cổ. Tôi có thể hướng dẫn chi tiết từng bước đo!",
      "thử đồ":
        "Tính năng thử đồ ảo AI của chúng tôi cho phép bạn xem thú cưng mặc quần áo trước khi mua. Chỉ cần chọn thú cưng và sản phẩm, AI sẽ tạo hình ảnh thực tế trong vài giây!",
      giá: "Giá sản phẩm từ $15-50 tùy loại. Áo thun: $15-25, Áo len: $20-35, Vest: $25-40, Trang phục đặc biệt: $30-50. Chúng tôi thường có khuyến mãi 20-30%!",
      "chăm sóc":
        "Để bảo quản quần áo thú cưng: Giặt nhẹ nhàng với nước lạnh, sử dụng xà phòng không mùi, phơi khô tự nhiên, tránh máy sấy và chất tẩy mạnh. Bảo quản nơi khô ráo, thoáng mát.",
      "mùa đông":
        "Bộ sưu tập mùa đông có áo phao ấm, áo len dày, áo hoodie lót lông và giày ủng chống nước. Đặc biệt phù hợp cho thú cưng lông ngắn hoặc sống ở vùng lạnh!",
      "phụ kiện":
        "Phụ kiện bao gồm: nơ cổ, mũ, kính mát, túi đeo, vòng cổ thời trang, giày dép và cả trang sức an toàn. Tất cả đều được thiết kế thoải mái và an toàn!",
      "dự tiệc":
        "Trang phục dự tiệc có váy công chúa, vest lịch lãm, áo tuxedo, váy cưới và trang phục theo chủ đề. Hoàn hảo cho sinh nhật, cưới hỏi hay các dịp đặc biệt!",
      "khuyến mãi":
        "Hiện tại chúng tôi có: Giảm 25% cho khách hàng mới, Mua 2 tặng 1 cho áo thun, Miễn phí ship đơn từ $50, Giảm 30% bộ sưu tập mùa đông!",
      "chất liệu":
        "Tất cả sản phẩm sử dụng chất liệu an toàn: Cotton organic, len merino tự nhiên, vải không gây dị ứng, không chứa hóa chất độc hại. Đã qua kiểm định an toàn quốc tế!",
    },
    en: {
      dog: "We have amazing outfits for dogs! From casual t-shirts to formal vests, warm hoodies and fun costumes. What type would you like to see? What's your dog's size?",
      cat: "Our cat clothing collection is very diverse! We have warm sweaters, cute dresses, elegant vests and lovely accessories like bow ties and hats. What style does your cat prefer?",
      size: "To choose the right size, measure: 1) Chest circumference (widest point), 2) Back length (neck to tail base), 3) Neck circumference. I can guide you step by step!",
      "try-on":
        "Our AI virtual try-on feature lets you see your pet wearing clothes before buying. Just select your pet and product, AI will create realistic images in seconds!",
      price:
        "Product prices range from $15-50. T-shirts: $15-25, Sweaters: $20-35, Vests: $25-40, Special outfits: $30-50. We often have 20-30% promotions!",
      care: "To care for pet clothes: Gentle wash with cold water, use unscented soap, air dry naturally, avoid dryer and strong bleach. Store in dry, ventilated place.",
      winter:
        "Winter collection includes warm jackets, thick sweaters, fleece-lined hoodies and waterproof boots. Perfect for short-haired pets or cold climates!",
      accessories:
        "Accessories include: bow ties, hats, sunglasses, bags, fashion collars, shoes and safe jewelry. All designed for comfort and safety!",
      party:
        "Party outfits include princess dresses, elegant vests, tuxedos, wedding dresses and themed costumes. Perfect for birthdays, weddings or special occasions!",
      promotions:
        "Current offers: 25% off for new customers, Buy 2 Get 1 for t-shirts, Free shipping on $50+, 30% off winter collection!",
      materials:
        "All products use safe materials: Organic cotton, natural merino wool, hypoallergenic fabric, no toxic chemicals. Internationally safety certified!",
    },
  },
}

// Simple AI response generator
export function generateChatbotResponse(
  userMessage: string,
  language: "vi" | "en" = "vi",
): {
  response: string
  suggestions: string[]
} {
  const message = userMessage.toLowerCase()
  const responses = chatbotResponses.responses[language]
  const suggestions = chatbotResponses.suggestions[language]

  // Check for keywords and return appropriate response
  if (message.includes("chó") || message.includes("dog")) {
    return {
      response: responses["chó"] || responses["dog"],
      suggestions: suggestions.slice(0, 4),
    }
  }

  if (message.includes("mèo") || message.includes("cat")) {
    return {
      response: responses["mèo"] || responses["cat"],
      suggestions: suggestions.slice(1, 5),
    }
  }

  if (message.includes("size") || message.includes("kích thước") || message.includes("đo")) {
    return {
      response: responses["size"],
      suggestions: suggestions.slice(2, 6),
    }
  }

  if (message.includes("thử đồ") || message.includes("try-on") || message.includes("ai")) {
    return {
      response: responses["thử đồ"] || responses["try-on"],
      suggestions: suggestions.slice(4, 8),
    }
  }

  if (message.includes("giá") || message.includes("price") || message.includes("cost") || message.includes("tiền")) {
    return {
      response: responses["giá"] || responses["price"],
      suggestions: suggestions.slice(6, 10),
    }
  }

  if (
    message.includes("chăm sóc") ||
    message.includes("care") ||
    message.includes("wash") ||
    message.includes("giặt")
  ) {
    return {
      response: responses["chăm sóc"] || responses["care"],
      suggestions: suggestions.slice(5, 9),
    }
  }

  if (message.includes("mùa đông") || message.includes("winter") || message.includes("ấm")) {
    return {
      response: responses["mùa đông"] || responses["winter"],
      suggestions: suggestions.slice(8, 12),
    }
  }

  if (
    message.includes("phụ kiện") ||
    message.includes("accessories") ||
    message.includes("nơ") ||
    message.includes("mũ")
  ) {
    return {
      response: responses["phụ kiện"] || responses["accessories"],
      suggestions: suggestions.slice(9, 13),
    }
  }

  if (
    message.includes("dự tiệc") ||
    message.includes("party") ||
    message.includes("sinh nhật") ||
    message.includes("cưới")
  ) {
    return {
      response: responses["dự tiệc"] || responses["party"],
      suggestions: suggestions.slice(10, 14),
    }
  }

  if (
    message.includes("khuyến mãi") ||
    message.includes("promotion") ||
    message.includes("giảm giá") ||
    message.includes("sale")
  ) {
    return {
      response: responses["khuyến mãi"] || responses["promotions"],
      suggestions: suggestions.slice(13, 16),
    }
  }

  if (
    message.includes("chất liệu") ||
    message.includes("material") ||
    message.includes("an toàn") ||
    message.includes("safe")
  ) {
    return {
      response: responses["chất liệu"] || responses["materials"],
      suggestions: suggestions.slice(15, 16).concat(suggestions.slice(0, 3)),
    }
  }

  // Default response for greetings or unknown messages
  const greetings = chatbotResponses.greeting[language]
  const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)]

  return {
    response: randomGreeting,
    suggestions: suggestions.slice(0, 4),
  }
}

// Chat session management
export function createChatSession(): ChatSession {
  return {
    id: Date.now().toString(),
    messages: [],
    createdAt: new Date(),
  }
}

export function addMessageToSession(
  session: ChatSession,
  role: "user" | "assistant",
  content: string,
  suggestions?: string[],
): ChatSession {
  const newMessage: ChatMessage = {
    id: Date.now().toString(),
    role,
    content,
    timestamp: new Date(),
    suggestions,
  }

  return {
    ...session,
    messages: [...session.messages, newMessage],
  }
}
