import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authBgImage = PlaceHolderImages.find(image => image.id === 'auth-background');

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {authBgImage && (
        <Image
          src={authBgImage.imageUrl}
          alt={authBgImage.description}
          fill
          className="object-cover"
          data-ai-hint={authBgImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-md"></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
