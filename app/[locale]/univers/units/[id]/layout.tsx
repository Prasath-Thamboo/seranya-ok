// Seranyanext/app/univers/units/[id]/layout.tsx

import FooterSetter from "@/components/FooterSetter"; // Importez FooterSetter
import { fetchUnitById } from "@/lib/queries/UnitQueries";
import { UnitModel } from "@/lib/models/UnitModels";
import React from "react";
import { getTranslations } from "next-intl/server";

interface UnitsLayoutProps {
  children: React.ReactNode;
  params: { id: string; locale: string };
}

const UnitsLayout = async ({ children, params }: UnitsLayoutProps) => {
  const id = parseInt(params.id, 10);
  const unit: UnitModel | null = await fetchUnitById(id);

  if (!unit) {
    const t = await getTranslations({ locale: params.locale, namespace: "entityDetail" });
    return <div>{t("notFound")}</div>;
  }

  return (
    <FooterSetter footerImage={unit.footerImage || "/images/default-footer.jpg"}>
      {children}
    </FooterSetter>
  );
};

export default UnitsLayout;
