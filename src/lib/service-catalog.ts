import type { Service } from "@/types";

export interface ServicePackage { packageId: string; name: string; service: Service; basePrice: number; deliveryWeeks: number; includedFeatures: string[]; optionalAddOns: { id: string; name: string; price: number }[]; }

const addOns = {
  web: [{ id: "copywriting", name: "Professional copywriting", price: 1200 }, { id: "extra-automation", name: "Additional automation workflow", price: 600 }],
  seo: [{ id: "content-pack", name: "Four optimized articles", price: 900 }, { id: "local-seo", name: "Local SEO setup", price: 450 }],
  social: [{ id: "short-video", name: "Short-form video pack", price: 800 }, { id: "community", name: "Community engagement", price: 500 }],
  automation: [{ id: "extra-workflow", name: "Additional workflow", price: 750 }, { id: "dashboard", name: "Operations dashboard", price: 1100 }],
};

export const serviceCatalog: ServicePackage[] = [
  { packageId:"web-starter",name:"Web Starter",service:"Website Development",basePrice:4500,deliveryWeeks:4,includedFeatures:["Five-page responsive site","Contact form","Basic analytics"],optionalAddOns:addOns.web },
  { packageId:"web-growth",name:"Web Growth",service:"Website Development",basePrice:8000,deliveryWeeks:6,includedFeatures:["Custom responsive site","CMS","Booking integration","Analytics"],optionalAddOns:addOns.web },
  { packageId:"web-automation",name:"Web Automation",service:"Website Development",basePrice:11800,deliveryWeeks:8,includedFeatures:["Custom website","CMS","Lead capture","Email automation","Advanced analytics"],optionalAddOns:addOns.web },
  { packageId:"seo-foundation",name:"SEO Foundation",service:"SEO",basePrice:1800,deliveryWeeks:4,includedFeatures:["Technical audit","Keyword plan","On-page foundations"],optionalAddOns:addOns.seo },
  { packageId:"seo-growth",name:"SEO Growth",service:"SEO",basePrice:3500,deliveryWeeks:6,includedFeatures:["Technical SEO","Content strategy","Link opportunity research"],optionalAddOns:addOns.seo },
  { packageId:"seo-authority",name:"SEO Authority",service:"SEO",basePrice:6000,deliveryWeeks:8,includedFeatures:["Full SEO program","Content production","Authority building"],optionalAddOns:addOns.seo },
  { packageId:"social-starter",name:"Social Starter",service:"Social Media Management",basePrice:1400,deliveryWeeks:4,includedFeatures:["Two channels","Content calendar","Eight posts"],optionalAddOns:addOns.social },
  { packageId:"social-growth",name:"Social Growth",service:"Social Media Management",basePrice:2800,deliveryWeeks:4,includedFeatures:["Three channels","Content strategy","Sixteen posts","Reporting"],optionalAddOns:addOns.social },
  { packageId:"social-pro",name:"Social Pro",service:"Social Media Management",basePrice:4800,deliveryWeeks:4,includedFeatures:["Four channels","Daily publishing","Campaign management","Reporting"],optionalAddOns:addOns.social },
  { packageId:"automation-starter",name:"Automation Starter",service:"AI Automation",basePrice:3000,deliveryWeeks:3,includedFeatures:["One workflow","Two integrations","Documentation"],optionalAddOns:addOns.automation },
  { packageId:"automation-growth",name:"Automation Growth",service:"AI Automation",basePrice:6500,deliveryWeeks:5,includedFeatures:["Three workflows","Five integrations","Team training"],optionalAddOns:addOns.automation },
  { packageId:"automation-advanced",name:"Automation Advanced",service:"AI Automation",basePrice:11000,deliveryWeeks:8,includedFeatures:["Custom agent workflow","Advanced integrations","Monitoring","Team training"],optionalAddOns:addOns.automation },
];

export const publicCatalogue = serviceCatalog.map(({ packageId, name, service, deliveryWeeks, includedFeatures, optionalAddOns }) => ({ packageId, name, service, deliveryWeeks, includedFeatures, optionalAddOns: optionalAddOns.map(({ id, name: addOnName }) => ({ id, name: addOnName })) }));
