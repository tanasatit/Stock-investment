import Link from 'next/link';

export function Navbar() {
  return (
    <nav className="bg-white shadow">
      <div className="container mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-gray-800">
              Stock Recommend
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <Link href="/preferences" className="text-gray-600 hover:text-gray-900">
              Preferences
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
