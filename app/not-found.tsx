import Link from "next/link";
import { Home, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-[#D94A4A] text-8xl font-extrabold mb-4">404</div>
        <h1 className="text-white text-3xl font-bold mb-3">Page Not Found</h1>
        <p className="text-[#B0B0B0] mb-8 max-w-sm mx-auto">
          The page you&apos;re looking for doesn&apos;t exist. But your taxi is still ready!
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl btn-primary font-semibold">
            <Home size={18} />Go Home
          </Link>
          <a
            href={getWhatsAppUrl("Hello! I want to book a taxi.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl btn-whatsapp font-semibold"
          >
            <MessageCircle size={18} />Book on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
