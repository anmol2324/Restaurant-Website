export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4 text-secondary">Gourmet Haven</h3>
          <p className="text-gray-400 max-w-sm mb-4">
            Enhancing your dining experience with world-class cuisines, seamless reservations, and curated culinary events.
          </p>
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Gourmet Haven. All rights reserved.</p>
        </div>
        <div className="md:text-right">
          <h3 className="text-xl font-bold mb-4">Developer Information</h3>
          <ul className="text-gray-400 space-y-2">
            <li>Built with Next.js 14 App Router</li>
            <li>Styled with Tailwind CSS</li>
            <li>TypeScript integrated</li>
            <li>Ready for Vercel Deployment</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
