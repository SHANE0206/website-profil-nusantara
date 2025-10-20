import Link from 'next/link';
import { dataLayanan } from '../../data/layanan';

export default function LayananPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-blue-900">Layanan Kami</h2>
        <p className="mt-4 text-lg text-gray-500">
          Solusi lengkap untuk kebutuhan digital bisnis Anda.
        </p>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {dataLayanan.map((layanan) => (
          <div key={layanan.id} className="bg-white shadow-lg rounded-lg overflow-hidden">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800">{layanan.nama}</h3>
              <p className="mt-3 text-gray-600">{layanan.deskripsi}</p>
              <div className="mt-4">
                <Link 
                  href={`/layanan/${layanan.slug}`} 
                  className="text-indigo-600 hover:text-indigo-800 font-semibold">
                  Baca Selengkapnya &rarr;
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}