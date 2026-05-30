import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.vidyavaidya.org";
const OG_IMAGE = `${SITE_URL}/og-cover.png`;

const DEFAULT_META = {
  title: "VidyaVaidya Foundation | Education and Healthcare Support in India",
  description:
    "VidyaVaidya Foundation supports education, healthcare, community care, volunteering, and donations for underserved communities in Nellore and across India.",
  keywords:
    "VidyaVaidya Foundation, NGO India, education support, healthcare support, community development, charity donation, volunteering, Nellore NGO, Andhra Pradesh foundation",
  index: true,
};

const ROUTE_META = [
  {
    test: (pathname) => pathname === "/",
    title: "VidyaVaidya Foundation | Education and Healthcare Support in India",
    description:
      "Explore VidyaVaidya Foundation's mission, stories, leadership, and community impact across education and healthcare initiatives.",
  },
  {
    test: (pathname) => pathname === "/mission",
    title: "Our Mission | VidyaVaidya Foundation",
    description:
      "Learn how VidyaVaidya Foundation advances quality education, healthcare access, and long-term community upliftment.",
  },
  {
    test: (pathname) => pathname === "/donate",
    title: "Donate Now | VidyaVaidya Foundation",
    description:
      "Support VidyaVaidya Foundation through one-time or recurring donations for education, healthcare, and community development programs.",
  },
  {
    test: (pathname) => pathname === "/partners",
    title: "Partners | VidyaVaidya Foundation",
    description:
      "Discover the organizations, hospitals, and technology partners collaborating with VidyaVaidya Foundation for social impact.",
  },
  {
    test: (pathname) => pathname.startsWith("/partners/"),
    title: "Partner Story | VidyaVaidya Foundation",
    description:
      "See how VidyaVaidya Foundation collaborates with mission-aligned partners to expand health, education, and community outreach.",
  },
  {
    test: (pathname) => pathname === "/PhotoGallery",
    title: "Photo Gallery | VidyaVaidya Foundation",
    description:
      "Browse VidyaVaidya Foundation's photo gallery featuring events, volunteer work, and beneficiary impact moments.",
  },
  {
    test: (pathname) => pathname === "/VideoGallery",
    title: "Video Gallery | VidyaVaidya Foundation",
    description:
      "Watch VidyaVaidya Foundation's stories, impact videos, and community outreach highlights in the video gallery.",
  },
  {
    test: (pathname) => pathname === "/news",
    title: "News and Events | VidyaVaidya Foundation",
    description:
      "Stay updated with VidyaVaidya Foundation news, events, announcements, and community milestone stories.",
  },
  {
    test: (pathname) => pathname === "/publishings",
    title: "Publishings | VidyaVaidya Foundation",
    description:
      "Read VidyaVaidya Foundation publications, reports, and knowledge resources connected to social impact and public health.",
  },
  {
    test: (pathname) => pathname === "/contact",
    title: "Contact Us | VidyaVaidya Foundation",
    description:
      "Contact VidyaVaidya Foundation for donations, volunteering, partnerships, support requests, and collaboration opportunities.",
  },
  {
    test: (pathname) => pathname === "/Ourvolunteers",
    title: "Our Volunteers | VidyaVaidya Foundation",
    description:
      "Meet the volunteers who help VidyaVaidya Foundation deliver education, care, and community support programs.",
  },
  {
    test: (pathname) => pathname === "/EducationSupport",
    title: "Education Support | VidyaVaidya Foundation",
    description:
      "Learn how VidyaVaidya Foundation supports student learning, school access, and educational opportunity for deserving communities.",
  },
  {
    test: (pathname) => pathname === "/NGO",
    title: "NGO Impact | VidyaVaidya Foundation",
    description:
      "Discover VidyaVaidya Foundation's wider NGO impact in rural development, education, healthcare, and service outreach.",
  },
  {
    test: (pathname) => pathname === "/join-community",
    title: "Join the Community | VidyaVaidya Foundation",
    description:
      "Join VidyaVaidya Foundation as a volunteer, donor, corporate supporter, or healthcare partner.",
  },
  {
    test: (pathname) => pathname === "/auth",
    title: "Login | VidyaVaidya Foundation",
    description: "Secure account access for VidyaVaidya Foundation donors and community members.",
    index: false,
  },
  {
    test: (pathname) => pathname === "/otp",
    title: "OTP Verification | VidyaVaidya Foundation",
    description: "Verify your VidyaVaidya Foundation account securely.",
    index: false,
  },
  {
    test: (pathname) => pathname === "/dashboard",
    title: "Dashboard | VidyaVaidya Foundation",
    description: "Private donor dashboard for VidyaVaidya Foundation.",
    index: false,
  },
  {
    test: (pathname) => pathname === "/payment",
    title: "Payment | VidyaVaidya Foundation",
    description: "Secure payment flow for VidyaVaidya Foundation donations.",
    index: false,
  },
  {
    test: (pathname) => pathname.startsWith("/admin"),
    title: "Admin | VidyaVaidya Foundation",
    description: "Administrative access for VidyaVaidya Foundation.",
    index: false,
  },
  {
    test: (pathname) => pathname.startsWith("/join/"),
    title: "Application Form | VidyaVaidya Foundation",
    description: "Private application workflow for VidyaVaidya Foundation community onboarding.",
    index: false,
  },
];

function ensureMeta(selector, attributes) {
  let node = document.head.querySelector(selector);

  if (!node) {
    node = document.createElement("meta");
    document.head.appendChild(node);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    node.setAttribute(key, value);
  });
}

function ensureLink(selector, attributes) {
  let node = document.head.querySelector(selector);

  if (!node) {
    node = document.createElement("link");
    document.head.appendChild(node);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    node.setAttribute(key, value);
  });
}

function getRouteMeta(pathname) {
  return ROUTE_META.find((entry) => entry.test(pathname)) ?? DEFAULT_META;
}

export default function SeoManager() {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname || "/";
    const routeMeta = getRouteMeta(pathname);
    const meta = { ...DEFAULT_META, ...routeMeta };
    const canonicalUrl = new URL(pathname, `${SITE_URL}/`).toString();
    const robots = meta.index
      ? "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      : "noindex, nofollow, noarchive";

    document.documentElement.lang = "en-IN";
    document.title = meta.title;

    ensureMeta('meta[name="description"]', { name: "description", content: meta.description });
    ensureMeta('meta[name="keywords"]', { name: "keywords", content: meta.keywords });
    ensureMeta('meta[name="robots"]', { name: "robots", content: robots });
    ensureMeta('meta[name="googlebot"]', { name: "googlebot", content: robots });
    ensureMeta('meta[property="og:title"]', { property: "og:title", content: meta.title });
    ensureMeta('meta[property="og:description"]', { property: "og:description", content: meta.description });
    ensureMeta('meta[property="og:url"]', { property: "og:url", content: canonicalUrl });
    ensureMeta('meta[property="og:image"]', { property: "og:image", content: OG_IMAGE });
    ensureMeta('meta[property="og:image:alt"]', {
      property: "og:image:alt",
      content: "VidyaVaidya Foundation branded social preview",
    });
    ensureMeta('meta[name="twitter:title"]', { name: "twitter:title", content: meta.title });
    ensureMeta('meta[name="twitter:description"]', { name: "twitter:description", content: meta.description });
    ensureMeta('meta[name="twitter:image"]', { name: "twitter:image", content: OG_IMAGE });
    ensureLink('link[rel="canonical"]', { rel: "canonical", href: canonicalUrl });

    const structuredData = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "NGO",
          "@id": `${SITE_URL}/#organization`,
          name: "VidyaVaidya Foundation",
          url: SITE_URL,
          logo: `${SITE_URL}/android-chrome-512x512.png`,
          image: OG_IMAGE,
          email: "info@vidyavaidya.org",
          telephone: "+91 9966557007",
          description: DEFAULT_META.description,
          areaServed: "India",
          address: {
            "@type": "PostalAddress",
            streetAddress: "CSR Houses, Near YK Achari School, Balaji Nagar Main Road",
            addressLocality: "Nellore",
            addressRegion: "Andhra Pradesh",
            postalCode: "524002",
            addressCountry: "IN",
          },
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer support",
              email: "info@vidyavaidya.org",
              telephone: "+91 9966557007",
              areaServed: "IN",
              availableLanguage: ["en", "te"],
            },
          ],
          sameAs: [
            "https://facebook.com/vidyavaidya",
            "https://instagram.com/vidyavaidya",
            "https://twitter.com/vidyavaidya",
            "https://linkedin.com/company/vidyavaidya",
          ],
          knowsAbout: [
            "Education Support",
            "Healthcare Support",
            "Community Development",
            "Volunteering",
            "Charity Donations",
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: "VidyaVaidya Foundation",
          inLanguage: "en-IN",
          publisher: {
            "@id": `${SITE_URL}/#organization`,
          },
        },
        {
          "@type": "WebPage",
          "@id": `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: meta.title,
          description: meta.description,
          inLanguage: "en-IN",
          isPartOf: {
            "@id": `${SITE_URL}/#website`,
          },
          about: {
            "@id": `${SITE_URL}/#organization`,
          },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: OG_IMAGE,
          },
        },
      ],
    };

    let script = document.getElementById("seo-structured-data");
    if (!script) {
      script = document.createElement("script");
      script.id = "seo-structured-data";
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(structuredData);
  }, [location.pathname]);

  return null;
}
