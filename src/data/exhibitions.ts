export interface Exhibition {
  slug: string;
  year: string;
  title: string;
  gallery: string;
  city: string;
  type: "Kişisel" | "Karma";
  date: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
}

export const exhibitionsData: Exhibition[] = [
  {
    slug: "sessizligin-yankisi",
    year: "2024",
    title: "Sessizliğin Yankısı",
    gallery: "Art House Istanbul",
    city: "İstanbul",
    type: "Kişisel",
    date: "15 Eylül - 30 Ekim 2024",
    description: "Sessizliğin Yankısı, sanatçının son iki yıl içerisinde ürettiği monokrom serisini merkezine alıyor. Sergi, gürültülü modern dünyada sessizliğin gücünü ve içsel dinginliğin form bulmuş hallerini keşfediyor. Büyük ölçekli tuvaller, izleyiciyi içine çeken derin bir atmosfer sunuyor.",
    heroImage: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=1600",
    galleryImages: [
      "https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "berlin-art-week",
    year: "2023",
    title: "Berlin Art Week",
    gallery: "Galerie Neue",
    city: "Berlin",
    type: "Karma",
    date: "10 - 17 Eylül 2023",
    description: "Berlin Sanat Haftası kapsamında düzenlenen bu karma sergi, Avrupa'nın yükselen çağdaş sanatçılarını bir araya getirdi. Emre Altuntop, 'Kentsel Kaos' serisinden üç önemli eserle katılım sağladı. Sergi, kentsel dokunun birey üzerindeki psikolojik etkilerini tartışmaya açtı.",
    heroImage: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&q=80&w=1600",
    galleryImages: [
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f205?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "modern-fragments",
    year: "2023",
    title: "Modern Fragments",
    gallery: "The Tate Modern",
    city: "Londra",
    type: "Karma",
    date: "5 - 20 Mayıs 2023",
    description: "Tate Modern'in özel projeler alanında sergilenen Modern Fragments, parçalanmış gerçekliklerin sanat yoluyla nasıl yeniden inşa edildiğine odaklanıyor. Altuntop'un 'Fragman' isimli enstalasyonu ve boyasal çalışmaları serginin en çok dikkat çeken bölümleri arasında yer aldı.",
    heroImage: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f205?auto=format&fit=crop&q=80&w=1600",
    galleryImages: [
      "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "katmanlar",
    year: "2022",
    title: "Katmanlar",
    gallery: "Akaretler No:37",
    city: "İstanbul",
    type: "Kişisel",
    date: "1 Ekim - 15 Kasım 2022",
    description: "Katmanlar sergisi, boyanın fiziksel bir kütle olarak tuval üzerindeki etkisine odaklanır. Üst üste binen renk ve dokuların oluşturduğu derinlik, insan belleğinin katmanlı yapısına bir göndermedir. Sergi, sanatseverler tarafından büyük ilgiyle karşılandı.",
    heroImage: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&q=80&w=1600",
    galleryImages: [
      "https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1558591710-4b4a1ae0f205?auto=format&fit=crop&q=80&w=800"
    ]
  }
];
