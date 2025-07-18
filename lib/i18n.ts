export type Language = "vi" | "en"

export const translations = {
  vi: {
    // Header
    home: "Trang chủ",
    products: "Sản phẩm",
    about: "Giới thiệu",
    login: "Đăng nhập",
    logout: "Đăng xuất",

    // Auth
    welcome: "Chào mừng đến với PawPal! 🐾",
    loginDesc: "Đăng nhập để tiếp tục mua sắm cho những người bạn lông xù",
    username: "Tên đăng nhập",
    password: "Mật khẩu",
    confirmPassword: "Xác nhận mật khẩu",
    enterUsername: "Nhập tên đăng nhập",
    enterPassword: "Nhập mật khẩu",
    confirmPasswordPlaceholder: "Xác nhận mật khẩu",
    signIn: "Đăng nhập",
    signUp: "Đăng ký",
    signingIn: "Đang đăng nhập...",
    creatingAccount: "Đang tạo tài khoản...",

    // Register
    joinFamily: "Tham gia gia đình PawPal! 🐾",
    registerDesc: "Tạo tài khoản để bắt đầu mua sắm cho thú cưng yêu quý",
    chooseUsername: "Chọn tên đăng nhập",
    createPassword: "Tạo mật khẩu",
    createAccount: "Tạo tài khoản",

    // Navigation
    noAccount: "Chưa có tài khoản?",
    haveAccount: "Đã có tài khoản?",
    signUpHere: "Đăng ký tại đây",
    signInHere: "Đăng nhập tại đây",

    // Success
    registerSuccess: "Đăng ký thành công! 🎉",
    registerSuccessDesc: "Tài khoản của bạn đã được tạo thành công.",
    loginSuccess: "Đăng nhập thành công!",
    logoutSuccess: "Đăng xuất thành công",
    seeYouSoon: "Hẹn gặp lại bạn!",

    // Errors
    usernameExists: "Tên đăng nhập đã tồn tại",
    invalidCredentials: "Tên đăng nhập hoặc mật khẩu không đúng",
    usernameRequired: "Tên đăng nhập phải có ít nhất 3 ký tự",
    passwordRequired: "Mật khẩu phải có ít nhất 6 ký tự",
    passwordMismatch: "Mật khẩu không khớp",

    // User Menu
    profile: "Hồ sơ",
    myOrders: "Đơn hàng của tôi",
    settings: "Cài đặt",
    memberSince: "Thành viên từ",

    // Language
    language: "Ngôn ngữ",
    vietnamese: "Tiếng Việt",
    english: "English",

    // Homepage
    heroTitle: "PawPal! 🐾",
    heroSubtitle: "Thời trang sành điệu cho những người bạn lông xù",
    whyChoose: "Tại sao chọn PawPal?",
    premiumQuality: "Chất lượng cao cấp",
    premiumQualityDesc: "Chất liệu cao cấp thoải mái và bền bỉ cho thú cưng của bạn",
    stylishDesigns: "Thiết kế thời trang",
    stylishDesignsDesc: "Những thiết kế trendy và thời trang giúp thú cưng của bạn nổi bật",
    petSafety: "An toàn cho thú cưng",
    petSafetyDesc: "Chất liệu an toàn, không độc hại, ưu tiên sức khỏe và sự thoải mái của thú cưng",
    fashionMeetsComfort: "Thời trang kết hợp thoải mái",
    fashionDesc:
      "Tại PawPal, chúng tôi tin rằng mọi thú cưng đều xứng đáng trông đẹp nhất và cảm thấy thoải mái nhất. Bộ sưu tập quần áo thú cưng được tuyển chọn cẩn thận của chúng tôi kết hợp phong cách, sự thoải mái và tính năng. Từ trang phục hàng ngày đến những dịp đặc biệt, chúng tôi có trang phục hoàn hảo cho người bạn lông xù của bạn.",
    shopNow: "Mua ngay",
    featuredProducts: "Sản phẩm nổi bật",
    viewAll: "Xem tất cả",
    addToCart: "Thêm vào giỏ",
    shopByPetType: "Mua sắm theo loại thú cưng",
    forDogs: "Dành cho chó",
    forDogsDesc: "Trang phục sành điệu cho người bạn chó của bạn",
    forCats: "Dành cho mèo",
    forCatsDesc: "Quần áo thoải mái và dễ thương cho mèo",
    accessories: "Phụ kiện",
    accessoriesDesc: "Hoàn thiện phong cách với các phụ kiện của chúng tôi",
    petBestFriend: "Người bạn tốt nhất mới của thú cưng",
    petBestFriendDesc:
      "Khám phá bộ sưu tập cao cấp quần áo thú cưng kết hợp sự thoải mái, phong cách và độ bền. Từ trang phục vui tươi hàng ngày đến những bộ đồ thanh lịch cho dịp đặc biệt, chúng tôi có mọi thứ mà người bạn lông xù của bạn cần để trông đẹp nhất.",
    exploreCollection: "Khám phá bộ sưu tập",
    stylishClothes: "Thời trang sành điệu cho những người bạn lông xù",
    ourStory: "Câu chuyện của chúng tôi",
    contactUs: "Liên hệ",
    careers: "Tuyển dụng",
    petClothing: "Quần áo thú cưng",
    seasonalItems: "Sản phẩm theo mùa",
    faq: "Câu hỏi thường gặp",
    shippingInfo: "Thông tin vận chuyển",
    returns: "Đổi trả",
    followUs: "Theo dõi chúng tôi",
    allRightsReserved: "Tất cả quyền được bảo lưu",

    // Products Page
    virtualTryOn: "Thử đồ ảo",
    virtualTryOnDesc: "Nhấp vào bất kỳ thú cưng nào để bắt đầu trải nghiệm thử đồ ảo!",
    aiTryOnAvailable: "Có sẵn thử đồ AI",
    petModelsAvailable: "Có sẵn 8 mô hình thú cưng",
    tryOnClothes: "Thử quần áo",
    startTryOn: "Bắt đầu thử đồ",
    petVirtualTryOn: "Thử đồ ảo cho thú cưng",
    aiPoweredVisualization: "Trực quan hóa quần áo bằng AI",
    choosePet: "Chọn thú cưng",
    selectClothes: "Chọn quần áo",
    aiResult: "Kết quả AI",
    chooseYourPet: "Bước 1: Chọn thú cưng của bạn",
    selectClothing: "Bước 2: Chọn quần áo",
    pleasSelectPet: "Vui lòng chọn thú cưng trước",
    aiResultStep: "Bước 3: Kết quả AI",
    tryOnAvailable: "Có thể thử đồ",
    analyzingPet: "Đang phân tích đặc điểm thú cưng...",
    processingClothing: "Đang xử lý sản phẩm quần áo...",
    generatingAI: "Đang tạo mô hình AI...",
    applyingFit: "Đang áp dụng độ vừa vặn...",
    finalizingResult: "Đang hoàn thiện kết quả...",
    complete: "Hoàn thành!",
    wearing: "đang mặc",
    aiGenerationComplete: "✨ Tạo AI hoàn thành!",
    tryAnotherCombination: "Thử kết hợp khác",
    aiGenerating: "🤖 AI đang tạo kết quả cho bạn...",
    readyToGenerate: "Sẵn sàng tạo kết quả",
    selectPetToStart: "Chọn thú cưng để bắt đầu trải nghiệm thử đồ",
    otherProducts: "Sản phẩm khác",
    elegantBlackCat: "Mèo đen thanh lịch với đôi mắt vàng",
    friendlyBulldog: "Chó Bulldog thân thiện với tính cách quyến rũ",
    mysteriousBlackCat: "Mèo đen bí ẩn với đôi mắt vàng sáng",
    playfulBeagle: "Chó Beagle vui tươi với đôi tai cụp đáng yêu",
    fluffyRagdoll: "Mèo Ragdoll lông xù với đôi mắt xanh tuyệt đẹp",
    adorablePoodle: "Chó Poodle đáng yêu với bộ lông xoăn vàng",
    beautifulTabby: "Mèo Tabby xám trắng xinh đẹp với đôi mắt sáng",
    energeticTerrier: "Chó Jack Russell con năng động với đôi mắt xanh sáng",
  },
  en: {
    // Header
    home: "Home",
    products: "Products",
    about: "About",
    login: "Login",
    logout: "Logout",

    // Auth
    welcome: "Welcome to PawPal! 🐾",
    loginDesc: "Sign in to continue shopping for your furry friends",
    username: "Username",
    password: "Password",
    confirmPassword: "Confirm Password",
    enterUsername: "Enter username",
    enterPassword: "Enter password",
    confirmPasswordPlaceholder: "Confirm password",
    signIn: "Sign In",
    signUp: "Sign Up",
    signingIn: "Signing In...",
    creatingAccount: "Creating Account...",

    // Register
    joinFamily: "Join PawPal Family! 🐾",
    registerDesc: "Create your account to start shopping for your beloved pets",
    chooseUsername: "Choose username",
    createPassword: "Create password",
    createAccount: "Create Account",

    // Navigation
    noAccount: "Don't have an account?",
    haveAccount: "Already have an account?",
    signUpHere: "Sign up here",
    signInHere: "Sign in here",

    // Success
    registerSuccess: "Registration Successful! 🎉",
    registerSuccessDesc: "Your account has been created successfully.",
    loginSuccess: "Login Successful!",
    logoutSuccess: "Logout Successful",
    seeYouSoon: "See you soon!",

    // Errors
    usernameExists: "Username already exists",
    invalidCredentials: "Invalid username or password",
    usernameRequired: "Username must be at least 3 characters",
    passwordRequired: "Password must be at least 6 characters",
    passwordMismatch: "Passwords do not match",

    // User Menu
    profile: "Profile",
    myOrders: "My Orders",
    settings: "Settings",
    memberSince: "Member since",

    // Language
    language: "Language",
    vietnamese: "Tiếng Việt",
    english: "English",

    // Homepage
    heroTitle: "PawPal! 🐾",
    heroSubtitle: "Stylish Clothes for Your Furry Friends",
    whyChoose: "Why Choose PawPal?",
    premiumQuality: "Premium Quality",
    premiumQualityDesc: "High-quality materials that are comfortable and durable for your pets",
    stylishDesigns: "Stylish Designs",
    stylishDesignsDesc: "Trendy and fashionable designs that make your pet stand out",
    petSafety: "Pet Safety",
    petSafetyDesc: "Safe, non-toxic materials that prioritize your pet's health and comfort",
    fashionMeetsComfort: "Fashion Meets Comfort",
    fashionDesc:
      "At PawPal, we believe every pet deserves to look and feel their best. Our carefully curated collection of pet clothing combines style, comfort, and functionality. From everyday wear to special occasions, we have the perfect outfit for your furry friend.",
    shopNow: "Shop Now",
    featuredProducts: "Featured Products",
    viewAll: "View All",
    addToCart: "Add to Cart",
    shopByPetType: "Shop by Pet Type",
    forDogs: "For Dogs",
    forDogsDesc: "Stylish outfits for your canine companion",
    forCats: "For Cats",
    forCatsDesc: "Comfortable and cute clothes for cats",
    accessories: "Accessories",
    accessoriesDesc: "Complete the look with our accessories",
    petBestFriend: "Your Pet's New Best Friend",
    petBestFriendDesc:
      "Discover our premium collection of pet clothing that combines comfort, style, and durability. From playful everyday wear to elegant special occasion outfits, we have everything your furry friend needs to look their absolute best.",
    exploreCollection: "Explore Collection",
    stylishClothes: "Stylish Clothes for Your Furry Friends",
    ourStory: "Our Story",
    contactUs: "Contact Us",
    careers: "Careers",
    petClothing: "Pet Clothing",
    seasonalItems: "Seasonal Items",
    faq: "FAQ",
    shippingInfo: "Shipping Info",
    returns: "Returns",
    followUs: "Follow Us",
    allRightsReserved: "All rights reserved",

    // Products Page
    virtualTryOn: "Virtual Try-On Products",
    virtualTryOnDesc: "Click on any pet to start the virtual try-on experience!",
    aiTryOnAvailable: "AI Try-On Available",
    petModelsAvailable: "8 Pet Models Available",
    tryOnClothes: "Try On Clothes",
    startTryOn: "Start Try-On",
    petVirtualTryOn: "Pet Virtual Try-On",
    aiPoweredVisualization: "AI-powered clothing visualization for your pets",
    choosePet: "Choose Pet",
    selectClothes: "Select Clothes",
    aiResult: "AI Result",
    chooseYourPet: "Step 1: Choose Your Pet",
    selectClothing: "Step 2: Select Clothing",
    pleasSelectPet: "Please select a pet first",
    aiResultStep: "Step 3: AI Result",
    tryOnAvailable: "Try-On Available",
    analyzingPet: "Analyzing pet features...",
    processingClothing: "Processing clothing item...",
    generatingAI: "Generating AI model...",
    applyingFit: "Applying clothing fit...",
    finalizingResult: "Finalizing result...",
    complete: "Complete!",
    wearing: "wearing",
    aiGenerationComplete: "✨ AI Generation Complete!",
    tryAnotherCombination: "Try Another Combination",
    aiGenerating: "🤖 AI is generating your result...",
    readyToGenerate: "Ready to generate result",
    selectPetToStart: "Select a pet to start the try-on experience",
    otherProducts: "Other Products",
    elegantBlackCat: "Elegant black cat with golden eyes",
    friendlyBulldog: "Friendly English Bulldog with charming personality",
    mysteriousBlackCat: "Mysterious black cat with bright golden eyes",
    playfulBeagle: "Playful Beagle with adorable floppy ears",
    fluffyRagdoll: "Fluffy Ragdoll cat with stunning blue eyes",
    adorablePoodle: "Adorable curly-haired Poodle with golden coat",
    beautifulTabby: "Beautiful gray and white tabby with bright eyes",
    energeticTerrier: "Energetic Jack Russell puppy with bright blue eyes",
  },
}

// Language context
export function getStoredLanguage(): Language {
  if (typeof window === "undefined") return "vi"

  try {
    const stored = localStorage.getItem("pawpal_language")
    return (stored as Language) || "vi"
  } catch {
    return "vi"
  }
}

export function setStoredLanguage(lang: Language): void {
  if (typeof window === "undefined") return
  localStorage.setItem("pawpal_language", lang)
}

export function t(key: string, lang: Language = "vi"): string {
  const keys = key.split(".")
  let value: any = translations[lang]

  for (const k of keys) {
    value = value?.[k]
  }

  return value || key
}
