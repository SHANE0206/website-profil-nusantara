import { dataLayanan } from '../../../data/layanan';
import { notFound } from 'next/navigation';

type PageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return dataLayanan.map((layanan) => ({
    slug: layanan.slug,
  }));
}

export default function DetailLayananPage({ params }: PageProps) {
  const { slug } = params;
  
  const layanan = dataLayanan.find((item) => item.slug === slug);

  if (!layanan) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="text-4xl font-extrabold text-gray-900">{layanan.nama}</h1>
      <p className="mt-4 text-xl text-gray-600">{layanan.deskripsi}</p>
      <div className="mt-8 prose prose-lg text-gray-500">
        <p>{layanan.detail}</p>
      </div>
    </div>
  );
}