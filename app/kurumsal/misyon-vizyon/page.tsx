import { Metadata } from 'next'
import { Target, Eye, Heart, Users, Globe, Shield, Lightbulb, HandHeart } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Misyon & Vizyon | Ecir Vakti',
  description: 'Ecir Vakti Derneği misyon ve vizyonu. Dünya üzerinde yaşanan sıkıntıları gidermek için çalışıyoruz.',
}

export default function MisyonVizyonPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Misyon & Vizyon
            </h1>
            <p className="text-lg text-white/80">
              Değerlerimiz ve hedeflerimiz doğrultusunda, daha iyi bir dünya için çalışıyoruz.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container py-16">
        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-3xl p-10 text-white">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
              <Target className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Misyonumuz</h2>
            <p className="text-white/90 leading-relaxed text-lg mb-6">
              Dünya üzerinde yaşanan tüm sıkıntıları kendi sıkıntımız bilerek, bu sıkıntıları
              gidermek için projeler geliştirmek ve ihtiyaç sahiplerine ulaşmak.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-white rounded-full mt-2" />
                <span className="text-white/90">Her insanın temel ihtiyaçlarına erişim hakkını savunmak</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-white rounded-full mt-2" />
                <span className="text-white/90">Ayrım gözetmeksizin yardım eli uzatmak</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-white rounded-full mt-2" />
                <span className="text-white/90">Şeffaf ve hesap verebilir çalışmalar yürütmek</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-3xl p-10 text-white">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
              <Eye className="w-10 h-10" />
            </div>
            <h2 className="text-3xl font-bold mb-6">Vizyonumuz</h2>
            <p className="text-white/90 leading-relaxed text-lg mb-6">
              Dünyada yaşanan tüm sıkıntıları giderebilmek için insanca bir yaşamı herkese
              ulaştırmak. Küresel dayanışma ile yoksulluğun ve açlığın olmadığı bir dünya
              için çalışmak.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-white rounded-full mt-2" />
                <span className="text-white/90">Sürdürülebilir yardım projeleri geliştirmek</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-white rounded-full mt-2" />
                <span className="text-white/90">Küresel dayanışma ağı oluşturmak</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-white rounded-full mt-2" />
                <span className="text-white/90">Farkındalık ve bilinç oluşturmak</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Temel Değerlerimiz
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Tüm çalışmalarımızda bu değerleri rehber ediniyoruz.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Heart, title: 'Şefkat', desc: 'Her canlıya merhamet ve sevgi ile yaklaşırız.' },
            { icon: Users, title: 'Dayanışma', desc: 'Birlikte hareket ederek güçleniyoruz.' },
            { icon: Shield, title: 'Şeffaflık', desc: 'Tüm faaliyetlerimizi açıkça paylaşırız.' },
            { icon: Globe, title: 'Evrensellik', desc: 'Irk, din, dil ayrımı gözetmeksizin yardım ederiz.' },
            { icon: Lightbulb, title: 'Yenilikçilik', desc: 'Sürekli gelişen çözümler üretiriz.' },
            { icon: HandHeart, title: 'Gönüllülük', desc: 'Kalben bağlı, gönüllü bir ekibiz.' },
            { icon: Target, title: 'Kararlılık', desc: 'Hedeflerimize ulaşana dek çalışırız.' },
            { icon: Eye, title: 'Vizyon', desc: 'Geleceği düşünerek hareket ederiz.' },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="bg-slate-100 dark:bg-slate-800 rounded-3xl p-12 text-center">
          <blockquote className="text-2xl md:text-3xl font-medium text-slate-900 dark:text-white mb-6 italic">
            "Kim bir cana kıyarsa, bütün insanlığı öldürmüş gibidir. Kim de bir canı kurtarırsa, bütün insanlığı kurtarmış gibidir."
          </blockquote>
          <p className="text-slate-600 dark:text-slate-400">— Mâide Suresi, 32. Ayet</p>
        </div>
      </div>
    </div>
  )
}
