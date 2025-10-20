export default function KontakPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold text-blue-900">Hubungi Kami</h2>
        <p className="mt-4 text-lg text-gray-500">
          Punya pertanyaan atau ingin memulai proyek? Kami siap membantu!
        </p>
      </div>
      <div className="mt-10 max-w-lg mx-auto">
        <div className="bg-white shadow-md rounded-lg p-8">
          <p className="text-gray-700"><strong>Email:</strong> halo@solusidigital.id</p>
          <p className="text-gray-700 mt-2"><strong>Telepon:</strong> (021) 1234 5678</p>
          <p className="text-gray-700 mt-2">
            <strong>Alamat:</strong>
            <br />
            Jalan Digital No. 123,
            <br />
            Jakarta Selatan, Indonesia
          </p>
        </div>
      </div>
    </div>
  );
}