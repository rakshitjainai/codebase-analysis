// import { useEffect, useState } from "react";
// import Head from "next/head";
// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Playfair_Display } from "next/font/google";

// const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

// export default function CertificateTemplates() {
//   const [templates, setTemplates] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("/api/templates")
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.error) throw new Error(data.error);
//         setTemplates(data);
//       })
//       .catch((err) => console.error("Error loading templates:", err))
//       .finally(() => setLoading(false));
//   }, []);

//   return (
//     <>
//       <Head>
//         <title>Free Certificate Templates | Certopus</title>
//         <meta
//           name="description"
//           content="Browse our collection of professional certificate templates. Create secure, easy-to-access digital credentials with Certopus."
//         />
//         <meta
//           property="og:title"
//           content="Free Certificate Templates | Certopus"
//         />
//         <meta
//           property="og:description"
//           content="Choose from our collection of professional certificate templates to create secure, verifiable digital credentials."
//         />
//         <meta property="og:type" content="website" />
//         <meta
//           property="og:url"
//           content="https://certopus.com/tools/certificate-designer/templates"
//         />
//         <meta property="og:image" content="/certopus-preview.png" />
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "CollectionPage",
//               name: "Certificate Templates",
//               description:
//                 "Choose from our collection of professional certificate templates to create secure, verifiable digital credentials.",
//               url: "https://certopus.com/tools/certificate-designer/templates",
//               itemListElement: templates.map((template, index) => ({
//                 "@type": "ListItem",
//                 position: index + 1,
//                 url: `https://certopus.com/tools/certificate-designer/templates/${template.template_id}`,
//                 name: template.title,
//                 description: template.description,
//                 image:
//                   template.link_to_certificate_preview || "/placeholder.svg",
//               })),
//             }),
//           }}
//         />
//       </Head>

//       <div className="min-h-screen bg-white">
//         <div className="container mx-auto px-4 py-16">
//           <div className="max-w-3xl mx-auto text-center mb-16 relative">
//             <h1
//               className={`${playfairDisplay.className} text-5xl font-bold mb-6 text-primary mt-8`}
//             >
//               Certificate Templates
//             </h1>
//             <p className="text-lg text-primary/80">
//               Choose from our collection of professional certificate templates
//               to create secure, verifiable digital credentials.
//             </p>
//           </div>

//           {loading ? (
//             <p className="text-center text-lg text-primary/70">
//               Loading templates...
//             </p>
//           ) : templates.length === 0 ? (
//             <p className="text-center text-lg text-primary/70">
//               No templates available.
//             </p>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {templates.map((template) => (
//                 <Link
//                   href={`/tools/certificate-designer/templates/${template.template_id}`}
//                   key={template.template_id}
//                   className="group relative"
//                 >
//                   <Card className="overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl bg-background border-none">
//                     <CardContent className="pt-6">
//                       <div className="relative overflow-hidden">
//                         <Image
//                           src={
//                             template.link_to_certificate_preview ||
//                             "/placeholder.svg"
//                           }
//                           alt={`Preview of ${template.title}`}
//                           width={400}
//                           height={300}
//                           priority={true}
//                           className="w-full h-56 object-cover transform transition-transform duration-500 group-hover:scale-110"
//                         />
//                         {template.category && (
//                           <div className="absolute top-4 left-4 z-20">
//                             <span className="px-3 py-1 bg-secondary rounded-full text-xs font-medium text-primary">
//                               {template.category}
//                             </span>
//                           </div>
//                         )}
//                         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
//                           <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex items-center gap-2 bg-background px-6 py-3 rounded-full font-medium text-primary">
//                             Preview{" "}
//                             <ArrowRight className="w-4 h-4 text-accent" />
//                           </div>
//                         </div>
//                       </div>
//                       <div className="p-6 relative">
//                         <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-16 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
//                         <h2 className="font-playfair text-xl font-semibold mb-2 text-primary group-hover:text-accent transition-colors">
//                           {template.title}
//                         </h2>
//                         <p className="text-primary/70 text-sm leading-relaxed">
//                           {template.description}
//                         </p>
//                       </div>
//                     </CardContent>
//                   </Card>
//                   <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg transform scale-[1.02] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
//                 </Link>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Playfair_Display } from "next/font/google";
const playfairDisplay = Playfair_Display({ subsets: ["latin"], weight: "700" });

const templates = [
  {
    id: 1,
    title: "Professional Achievement",
    description:
      "Modern certificate design perfect for recognizing workplace accomplishments and career milestones.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Corporate",
  },
  {
    id: 2,
    title: "Academic Excellence",
    description:
      "Elegant certificate template designed for academic achievements and educational recognition.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Education",
  },
  {
    id: 3,
    title: "Digital Badge",
    description:
      "Contemporary digital badge design for skills verification and online credentials.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Digital",
  },
  {
    id: 4,
    title: "Course Completion",
    description:
      "Clean and professional template for course completion certification.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Education",
  },
  {
    id: 5,
    title: "Workshop Certificate",
    description:
      "Modern design for workshop participation and training program completion.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Training",
  },
  {
    id: 6,
    title: "Corporate Recognition",
    description:
      "Premium certificate design for corporate awards and recognition programs.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Corporate",
  },
  {
    id: 7,
    title: "Skill Certification",
    description:
      "Professional template for certifying specific skills and competencies.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Skills",
  },
  {
    id: 8,
    title: "Event Participation",
    description:
      "Stylish certificate design for event participation and attendance recognition.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Events",
  },
  {
    id: 9,
    title: "Achievement Badge",
    description:
      "Modern digital badge design for recognizing special achievements and milestones.",
    image: "/placeholder.svg?height=400&width=300",
    category: "Digital",
  },
];

export const metadata = {
  title: "Free Certificate Templates | Certopus",
  description:
    "Browse our collection of professional certificate templates. Create secure, easy to access digital credentials with Certopus.",
};

export default function CertificateTemplates() {
  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center mb-16 relative">
          <h1
            className={`${playfairDisplay.className}  text-5xl font-bold mb-6 text-primary mt-8`}
          >
            Certificate Templates
          </h1>
          <p className="text-lg text-primary/80">
            Choose from our collection of professional certificate templates to
            create secure, verifiable digital credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <Link
              href={`/tools/certificate-designer/templates/${template.id}`}
              key={template.id}
              className="group relative"
            >
              <Card className="overflow-hidden transform transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl bg-background border-none">
                <CardContent className="pt-6">
                  <div className="relative overflow-hidden">
                    <Image
                      src={template.image || "/placeholder.svg"}
                      alt={template.title}
                      width={400}
                      height={300}
                      className="w-full h-56 object-cover transform transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 z-20">
                      <span className="px-3 py-1 bg-secondary rounded-full text-xs font-medium text-primary">
                        {template.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 z-20">
                      <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex items-center gap-2 bg-background px-6 py-3 rounded-full font-medium text-primary">
                        Preview <ArrowRight className="w-4 h-4 text-accent" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-16 bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
                    <h2 className="font-playfair text-xl font-semibold mb-2 text-primary group-hover:text-accent transition-colors">
                      {template.title}
                    </h2>
                    <p className="text-primary/70 text-sm leading-relaxed">
                      {template.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-primary/10 rounded-lg transform scale-[1.02] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
