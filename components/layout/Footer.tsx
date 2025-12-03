'use client'

import Link from 'next/link'
import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { contactInfo, projects } from '@/lib/data'

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-white">
      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className="text-2xl font-bold">Ecir Vakti</span>
                <p className="text-xs text-primary-300">Hayır ve İyilik</p>
              </div>
            </Link>
            <p className="text-slate-300 mb-6 leading-relaxed">
              2022 yılından bu yana yurt içi ve yurt dışında insani yardım çalışmaları yürütüyoruz.
              Dünya üzerinde yaşanan sıkıntıları gidermek için çalışıyoruz.
            </p>
            <div className="flex gap-3">
              <a
                href={contactInfo.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={contactInfo.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={contactInfo.socialMedia.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={contactInfo.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Kurumsal</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/kurumsal/hakkimizda" className="text-slate-300 hover:text-white transition-colors">
                  Hakkımızda
                </Link>
              </li>
              <li>
                <Link href="/kurumsal/misyon-vizyon" className="text-slate-300 hover:text-white transition-colors">
                  Misyon & Vizyon
                </Link>
              </li>
              <li>
                <Link href="/kurumsal/hesap-numaralari" className="text-slate-300 hover:text-white transition-colors">
                  Hesap Numaraları
                </Link>
              </li>
              <li>
                <Link href="/sss" className="text-slate-300 hover:text-white transition-colors">
                  Sık Sorulan Sorular
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="text-slate-300 hover:text-white transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Projelerimiz</h3>
            <ul className="space-y-3">
              {projects.slice(0, 6).map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/projeler/${project.slug}`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">İletişim</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300">{contactInfo.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
                <a href={`mailto:${contactInfo.email}`} className="text-slate-300 hover:text-white transition-colors">
                  {contactInfo.email}
                </a>
              </li>
              {contactInfo.phones.map((phone, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-slate-300 hover:text-white transition-colors">
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Ecir Vakti Derneği. Tüm hakları saklıdır.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/gizlilik-politikasi" className="text-slate-400 hover:text-white transition-colors">
                Gizlilik Politikası
              </Link>
              <Link href="/kullanim-kosullari" className="text-slate-400 hover:text-white transition-colors">
                Kullanım Koşulları
              </Link>
              <Link href="/kvkk" className="text-slate-400 hover:text-white transition-colors">
                KVKK
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
