import { Project, BankAccount, FAQ, HeroSlide, Statistic, NavItem } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    slug: 'kurban-bagisi',
    title: 'Kurban Bağışı',
    description: 'Afrika\'da açlık ve yoksullukla mücadele eden kardeşlerimize kurban bağışı yapın.',
    longDescription: 'Kurban bayramında, Afrika\'daki ihtiyaç sahibi kardeşlerimize kurban bağışında bulunarak onların yüzünü güldürün. Her kurban, bir ailenin sofrası olsun.',
    image: 'https://images.unsplash.com/photo-1545579133-99bb5ab189bd?w=800',
    price: 3000,
    category: 'kurban',
    progress: 75,
    goal: 1000,
    raised: 750,
    features: [
      '24 saat içinde kesim videosu',
      'WhatsApp ile görüntü paylaşımı',
      'Adak, Akika ve Şükür kurbanları',
      'Profesyonel kesim hizmeti'
    ],
    faq: [
      {
        question: 'Kurban videom ne zaman ulaşır?',
        answer: 'Kesim videolarınız 24 saat içinde WhatsApp üzerinden tarafınıza iletilir.'
      },
      {
        question: 'Hangi bölgelerde kesim yapılıyor?',
        answer: 'Kurbanlarımız Afrika\'nın çeşitli ülkelerinde ihtiyaç sahiplerine ulaştırılmaktadır.'
      }
    ]
  },
  {
    id: '2',
    slug: 'su-kuyusu',
    title: 'Su Kuyusu',
    description: 'Temiz suya erişimi olmayan bölgelerde su kuyusu açarak hayat verin.',
    longDescription: 'Dünyada 1.9 milyar kişi temiz su kaynaklarına erişemiyor. Su kuyusu bağışınızla binlerce insanın temiz suya kavuşmasını sağlayın.',
    image: 'https://images.unsplash.com/photo-1594398901394-4e34939a4fd0?w=800',
    price: 15000,
    minPrice: 400,
    maxPrice: 60000,
    category: 'su-kuyusu',
    progress: 60,
    goal: 100,
    raised: 60,
    features: [
      'Asya Su Kuyusu: 15.000 TL',
      'Afrika Su Kuyusu: 60.000 TL',
      'Hisse Bağışı: 400 TL',
      'Kuyu ömrü: 8-10 yıl'
    ],
    faq: [
      {
        question: 'Su kuyusu ne kadar sürede açılır?',
        answer: 'Bangladeş\'te ortalama 2 ay, Afrika\'da ortalama 3 ay sürmektedir.'
      },
      {
        question: 'Kuyu görselleri paylaşılıyor mu?',
        answer: 'Evet, açılan kuyunun görselleri WhatsApp veya mail ile tarafınıza iletilir.'
      }
    ]
  },
  {
    id: '3',
    slug: 'iftar-bagisi',
    title: 'İftar Bağışı',
    description: 'Afrika\'da sıcak bir iftar sofrası kurmak için bağış yapın.',
    longDescription: 'Ramazan ayında Afrika\'daki kardeşlerimize sıcak iftar yemekleri ulaştırıyoruz. Bir sofra, 10 kişinin karnını doyuruyor.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800',
    price: 100,
    minPrice: 100,
    maxPrice: 1000,
    category: 'iftar',
    progress: 85,
    goal: 5000,
    raised: 4250,
    features: [
      'Tek Yemek: 100 TL',
      'Bir Sofra (10 kişi): 1.000 TL',
      '50+ bağışta video çekimi',
      'Taze ve sağlıklı yemekler'
    ]
  },
  {
    id: '4',
    slug: 'kuran-hediyesi',
    title: 'Kur\'an Hediyesi',
    description: 'Kur\'an-ı Kerim\'e ulaşamayan kardeşlerimize hediye edin.',
    longDescription: 'Dünyanın dört bir yanında Kur\'an-ı Kerim\'e erişimi olmayan Müslümanlara kutsal kitabımızı ulaştırıyoruz.',
    image: 'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=800',
    price: 150,
    category: 'kuran',
    progress: 70,
    goal: 2000,
    raised: 1400,
    features: [
      'Kaliteli baskı Kur\'an-ı Kerim',
      'Dünyanın farklı bölgelerine ulaşım',
      'Hediye paketi seçeneği'
    ]
  },
  {
    id: '5',
    slug: 'ekmek-bagisi',
    title: 'Ekmek Bağışı',
    description: '100 TL ile bir ailenin günlük ekmek ihtiyacını karşılayın.',
    longDescription: 'Günlük besin ihtiyaçlarının başında gelen ekmek, her sofranın olmazsa olmazıdır. Afrika\'daki ailelere taze ekmek ulaştırıyoruz.',
    image: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=800',
    price: 100,
    category: 'ekmek',
    progress: 90,
    goal: 3000,
    raised: 2700,
    features: [
      '100 TL = 5 ekmek + günlük yemek',
      'Her gün taze ekmek dağıtımı',
      'Afrika bölgesi odaklı'
    ]
  },
  {
    id: '6',
    slug: 'kis-paketi',
    title: 'Kış Paketi',
    description: 'Soğuk kış günlerinde ihtiyaç sahiplerine sıcaklık ulaştırın.',
    longDescription: 'Kış aylarında soğukla mücadele eden ailelere kış paketi yardımı ulaştırıyoruz. Battaniye, mont, bot ve temel ihtiyaç malzemeleri.',
    image: 'https://images.unsplash.com/photo-1578168103725-1f07f6c5a3e0?w=800',
    price: 750,
    category: 'kis-paketi',
    progress: 55,
    goal: 1000,
    raised: 550,
    features: [
      'Battaniye ve mont',
      'Kışlık bot',
      'Temel ihtiyaç malzemeleri',
      'Savaş bölgelerine ulaşım'
    ]
  },
  {
    id: '7',
    slug: 'kumanya-bagisi',
    title: 'Kumanya Bağışı',
    description: 'Temel gıda maddelerinden oluşan kumanya paketi bağışlayın.',
    longDescription: 'Dünyada 811 milyon insan açlıkla mücadele ediyor. Kumanya paketlerimiz temel gıda maddelerini içererek ailelerin beslenme ihtiyacını karşılıyor.',
    image: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
    price: 500,
    category: 'kumanya',
    progress: 65,
    goal: 2000,
    raised: 1300,
    features: [
      'Temel gıda maddeleri',
      'Bir aile için yeterli',
      'Afrika ve Bangladeş bölgesi'
    ]
  },
  {
    id: '8',
    slug: 'zekat-bagisi',
    title: 'Zekat Bağışı',
    description: 'Zekatınızı ihtiyaç sahiplerine güvenle ulaştırıyoruz.',
    longDescription: 'Zekat, İslam\'ın beş şartından biridir. Zekatınızı güvenilir ellerde, gerçek ihtiyaç sahiplerine ulaştırıyoruz.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800',
    price: 0,
    category: 'zekat',
    features: [
      'Güvenilir dağıtım',
      'Şeffaf raporlama',
      'Yıl boyu zekat kabulu',
      'Nisap hesaplama desteği'
    ]
  }
]

export const bankAccounts: BankAccount[] = [
  {
    bank: 'Ziraat Bankası',
    currency: 'TRY',
    iban: 'TR84 0001 0011 1297 6597 0250 01',
    accountName: 'Ecir Vakti Derneği'
  },
  {
    bank: 'Ziraat Bankası',
    currency: 'USD',
    iban: 'TR84 0001 0011 1297 6597 0250 02',
    accountName: 'Ecir Vakti Derneği'
  },
  {
    bank: 'Ziraat Bankası',
    currency: 'EUR',
    iban: 'TR84 0001 0011 1297 6597 0250 03',
    accountName: 'Ecir Vakti Derneği'
  }
]

export const generalFAQs: FAQ[] = [
  {
    question: 'Ecir Vakti Derneği nasıl kuruldu?',
    answer: 'Ecir Vakti Derneği 2022 yılında "Ecir Vakti" hareketiyle yola çıktı. Yurt içi ve yurt dışında insani ve İslami yardım çalışmaları yürütmektedir.'
  },
  {
    question: 'Derneğin herhangi bir siyasi bağlantısı var mı?',
    answer: 'Hayır, derneğimiz herhangi bir ideolojik hareket veya siyasi parti ile bağı bulunmamaktadır.'
  },
  {
    question: 'Bağışlarım güvende mi?',
    answer: 'Evet, tüm bağışlarınız SSL sertifikası ile korunmaktadır. Stripe altyapısı ile güvenli ödeme yapabilirsiniz.'
  },
  {
    question: 'Bağış makbuzu alabilir miyim?',
    answer: 'Evet, her bağış sonrası e-posta adresinize otomatik olarak bağış makbuzu gönderilmektedir.'
  },
  {
    question: 'Aylık düzenli bağış yapabilir miyim?',
    answer: 'Evet, aylık otomatik bağış seçeneğimiz bulunmaktadır. İstediğiniz zaman iptal edebilirsiniz.'
  }
]

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: '24 Saatte Videolu Kurban Bağışı',
    subtitle: 'Afrika\'daki kardeşlerimize kurban bağışı yapın, 24 saat içinde kesim videosunu alın.',
    image: 'https://images.unsplash.com/photo-1545579133-99bb5ab189bd?w=1920',
    buttonText: 'Kurban Bağışı Yap',
    buttonLink: '/projeler/kurban-bagisi'
  },
  {
    id: 2,
    title: 'Su Hayattır',
    subtitle: 'Temiz suya erişimi olmayan milyonlarca insana su kuyusu açarak hayat verin.',
    image: 'https://images.unsplash.com/photo-1594398901394-4e34939a4fd0?w=1920',
    buttonText: 'Su Kuyusu Aç',
    buttonLink: '/projeler/su-kuyusu'
  },
  {
    id: 3,
    title: 'Bir Sofra Bin Dua',
    subtitle: 'Afrika\'da sıcak bir iftar sofrası kurmak için bağış yapın.',
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1920',
    buttonText: 'İftar Bağışı Yap',
    buttonLink: '/projeler/iftar-bagisi'
  },
  {
    id: 4,
    title: 'Zekatınız Emanetimiz',
    subtitle: 'Zekatınızı güvenilir ellerde, gerçek ihtiyaç sahiplerine ulaştırıyoruz.',
    image: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=1920',
    buttonText: 'Zekat Ver',
    buttonLink: '/projeler/zekat-bagisi'
  }
]

export const statistics: Statistic[] = [
  { value: 50000, suffix: '+', label: 'Bağışçı', icon: 'users' },
  { value: 345, label: 'Gönüllü', icon: 'heart' },
  { value: 25, suffix: '+', label: 'Ülke', icon: 'globe' },
  { value: 100, suffix: '+', label: 'Proje', icon: 'folder' }
]

export const navItems: NavItem[] = [
  { label: 'Ana Sayfa', href: '/' },
  {
    label: 'Kurumsal',
    href: '/kurumsal',
    children: [
      { label: 'Hakkımızda', href: '/kurumsal/hakkimizda' },
      { label: 'Misyon & Vizyon', href: '/kurumsal/misyon-vizyon' },
      { label: 'Hesap Numaraları', href: '/kurumsal/hesap-numaralari' }
    ]
  },
  {
    label: 'Projelerimiz',
    href: '/projeler',
    children: [
      { label: 'Kurban Bağışı', href: '/projeler/kurban-bagisi' },
      { label: 'Su Kuyusu', href: '/projeler/su-kuyusu' },
      { label: 'İftar Bağışı', href: '/projeler/iftar-bagisi' },
      { label: 'Kur\'an Hediyesi', href: '/projeler/kuran-hediyesi' },
      { label: 'Ekmek Bağışı', href: '/projeler/ekmek-bagisi' },
      { label: 'Kış Paketi', href: '/projeler/kis-paketi' },
      { label: 'Kumanya Bağışı', href: '/projeler/kumanya-bagisi' },
      { label: 'Zekat Bağışı', href: '/projeler/zekat-bagisi' }
    ]
  },
  { label: 'Bağış Yap', href: '/bagis' },
  { label: 'SSS', href: '/sss' },
  { label: 'İletişim', href: '/iletisim' }
]

export const contactInfo = {
  address: 'Zafer Mh. Damla Sk. No:3/A Yenibosna Bahçelievler İSTANBUL',
  email: 'iletisim@ecirvakti.org.tr',
  phones: [
    '0552 927 02 30',
    '0552 927 50 30',
    '0212 935 09 09'
  ],
  whatsapp: '+905529275030',
  socialMedia: {
    facebook: 'https://facebook.com/ecirvakti',
    instagram: 'https://instagram.com/ecirvakti',
    twitter: 'https://twitter.com/ecirvakti',
    youtube: 'https://youtube.com/ecirvakti'
  }
}
