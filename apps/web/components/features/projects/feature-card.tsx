import { Card3D } from "@/components/shared/effects/card-3d";
import { LightweightMarkdown } from "@/components/shared/lightweight-markdown";

interface FeatureCardProps {
  feature: string;
  index: number;
}

export const FeatureCard = ({ feature, index }: FeatureCardProps) => (
  <Card3D
    className="h-full border border-border/50 bg-card p-5 shadow-sm transition-colors"
    containerClassName="feature-card h-full"
    variant="compact"
  >
    <div className="flex items-start gap-4">
      <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-secondary font-mono text-[10px] text-muted-foreground ring-1 ring-border/50">
        {(index + 1).toString().padStart(2, "0")}
      </div>
      <div className="min-w-0 flex-1 py-0.5 text-[15px] text-foreground/90 leading-relaxed">
        <LightweightMarkdown className="[&_strong]:font-semibold [&_strong]:text-foreground">
          {feature}
        </LightweightMarkdown>
      </div>
    </div>
  </Card3D>
);
