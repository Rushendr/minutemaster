// ============================================================
// AD BANNER COMPONENT
// Renders a centered clickable advertisement image.
// To change ad images/links, update the props passed in App.tsx.
// ============================================================

interface AdBannerProps {
  imageUrl: string; // URL of the ad image
  linkUrl: string; // URL to open when clicked
  width: number; // Image width in pixels
  height: number; // Image height in pixels
}

export function AdBanner({ imageUrl, linkUrl, width, height }: AdBannerProps) {
  return (
    // Centered wrapper — overflow hidden prevents horizontal scroll on small screens
    <div className="w-full overflow-x-hidden bg-card border-y border-border py-2 flex justify-center print:hidden">
      <a
        href={linkUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Advertisement"
        data-ocid="ad.banner.link"
      >
        <img
          src={imageUrl}
          width={width}
          height={height}
          alt="Advertisement"
          className="block max-w-full h-auto"
          style={{ maxHeight: `${height}px` }}
        />
      </a>
    </div>
  );
}
