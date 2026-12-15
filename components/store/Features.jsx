import {
  Truck,
  ShieldCheck,
  Headphones,
  RotateCcw,
} from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free shipping on orders over $50",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description: "100% secure payment",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "We're here whenever you need us",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day easy return policy",
  },
];

export default function Features() {
  return (
    <section className="border-y bg-white">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 md:grid-cols-2 lg:grid-cols-4">

        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className="flex items-center gap-4 border-b p-8 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-600">
                <Icon size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
}