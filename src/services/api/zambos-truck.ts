export interface ZambosTruckView {
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    ctaUrl: string;
    videoUrl: string;
    bannerImage: string;
  };
  packages: {
    title: string;
    subtitle: string;
    items: string[];
  };
  howTo: {
    title: string;
    subtitle: string;
    steps: { icon: string; title: string; desc: string }[];
  };
  models: {
    title: string;
    items: { name: string; image: string }[];
  };
  recipes: {
    title: string;
    subtitle: string;
    items: { title: string; desc: string; image: string; price: string }[];
  };
  gallery: {
    title: string;
    images: { url: string; category: string }[];
  };
  form: {
    title: string;
    description: string;
    submit: string;
    fields: { name: string; label: string; type: string; required: boolean; options?: string[] }[];
  };
  ctaJoin: {
    title: string;
    button: string;
    buttonUrl: string;
  };
  whatsapp: {
    phone: string;
    message: string;
  };
}

export const emptyZambosTruck: ZambosTruckView = {
  hero: { title: '', subtitle: '', cta: '', ctaUrl: '', videoUrl: '', bannerImage: '' },
  packages: { title: '', subtitle: '', items: [] },
  howTo: { title: '', subtitle: '', steps: [] },
  models: { title: '', items: [] },
  recipes: { title: '', subtitle: '', items: [] },
  gallery: { title: '', images: [] },
  form: { title: '', description: '', submit: '', fields: [] },
  ctaJoin: { title: '', button: '', buttonUrl: '' },
  whatsapp: { phone: '', message: '' },
};
