import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, Target, Eye, Users, Globe, Award, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Hakkımızda | Ecir Vakti',
  description: 'Ecir Vakti Derneği hakkında bilgi edinin. 2022\'den bu yana yurt içi ve yurt dışında insani yardım çalışmaları yürütüyoruz.',
}

export default function HakkimizdaPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[300px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1920"
          alt="Hakkımızda"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/90 to-primary-900/70" />
        <div className="absolute inset-0 flex items-center">
          <div className="container">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Hakkımızda
            </h1>
            <p className="text-lg text-white/80 max-w-2xl">
              Ecir Vakti Derneği olarak, dünya üzerinde yaşanan sıkıntıları gidermek için çalışıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container py-16">
        {/* About Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              Biz Kimiz
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Ecir Vakti Derneği
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Ecir Vakti Derneği 2022 yılında "Ecir Vakti" hareketiyle yola çıktı. Başta yurt içi ve
              yurt dışı olmak üzere insani ve İslami yardım çalışmaları yürütmekteyiz.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
              Dünyada yaşanan açlık, yoksulluk ve çeşitli felaketlerin yaşandığı bölgelerde
              sıkıntıları gidermeyi hedefliyoruz. Herhangi bir ideolojik hareket veya siyasi
              parti ile bağımız bulunmamaktadır.
            </p>
            <Link href="/iletisim" className="btn-primary">
              Bizimle İletişime Geçin
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800"
              alt="Yardım Çalışmaları"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-8 text-white">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Misyonumuz</h3>
            <p className="text-white/90 leading-relaxed">
              Dünya üzerinde yaşanan tüm sıkıntıları kendi sıkıntımız bilerek, bu sıkıntıları
              gidermek için projeler geliştirmek ve ihtiyaç sahiplerine ulaşmak. Her insanın
              temel ihtiyaçlarına erişim hakkını savunmak.
            </p>
          </div>
          <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-3xl p-8 text-white">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
              <Eye className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Vizyonumuz</h3>
            <p className="text-white/90 leading-relaxed">
              Dünyada yaşanan tüm sıkıntıları giderebilmek için insanca bir yaşamı herkese
              ulaştırmak. Küresel dayanışma ile yoksulluğun ve açlığın olmadığı bir dünya
              için çalışmak.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Değerlerimiz
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Çalışmalarımızda her zaman bu değerleri ön planda tutuyoruz.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Heart, title: 'Şefkat', desc: 'Her canlıya merhamet' },
            { icon: Users, title: 'Dayanışma', desc: 'Birlikte güçlüyüz' },
            { icon: Award, title: 'Şeffaflık', desc: 'Hesap verebilirlik' },
            { icon: Globe, title: 'Evrensellik', desc: 'Ayrım gözetmeksizin' },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-slate-100 dark:bg-slate-800 rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Siz de Aramıza Katılın
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
            Bağışlarınızla veya gönüllü çalışmalarınızla bu güzel yolculuğun bir parçası olun.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/bagis" className="btn-accent">
              <Heart className="w-4 h-4 mr-2" />
              Bağış Yap
            </Link>
            <Link href="/iletisim" className="btn-secondary">
              Gönüllü Ol
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
