import { ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import Layout from "@/components/Layout";
import StepIndicator from "@/components/StepIndicator";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";

interface GeyserSelectionLayoutProps {
  children: ReactNode;
  title: string;
  description?: string;
  currentStep: number;
  showBackButton?: boolean;
  backUrl?: string;
}

const GEYSER_STEPS = [
  "Brand Logo",
  "Geyser Type",
  "Star Rating",
  "Capacity",
  "Products",
];

const GeyserSelectionLayout = ({
  children,
  title,
  description,
  currentStep,
  showBackButton = true,
  backUrl,
}: GeyserSelectionLayoutProps) => {
  const { brand, type, star } = useParams<{
    brand?: string;
    type?: string;
    star?: string;
  }>();

  const stepUrls: (string | null)[] = [
    currentStep > 0 ? "/geysers" : null,
    currentStep > 1 && brand ? `/geysers/${brand}` : null,
    currentStep > 2 && brand && type ? `/geysers/${brand}/${type}` : null,
    currentStep > 3 && brand && type && star
      ? `/geysers/${brand}/${type}/${star}`
      : null,
    null,
  ];

  const resolvedBackUrl = backUrl ?? stepUrls[currentStep - 1] ?? "/geysers";

  return (
    <Layout>
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-5xl mx-auto">
          <StepIndicator
            steps={GEYSER_STEPS}
            currentStep={currentStep}
            stepUrls={stepUrls}
          />

          <div className="mt-8">
            {showBackButton && (
              <Button asChild variant="ghost" size="sm" className="group mb-4">
                <Link to={resolvedBackUrl}>
                  <ChevronLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                  Back to previous
                </Link>
              </Button>
            )}

            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
              {description && (
                <p className="text-gray-600 max-w-2xl mx-auto">{description}</p>
              )}
            </div>

            {children}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default GeyserSelectionLayout;
