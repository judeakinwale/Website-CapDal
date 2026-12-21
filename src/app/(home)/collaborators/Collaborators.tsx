"use client";
import SimpleCollaboratorsection, {
  geServiceVariantByIndex,
} from "@/components/common/card/simple-service-section";
import Hero, { getCtaVariantByIndex } from "@/components/common/hero";
import NoItemFound from "@/components/common/no-item-found";
import { SiteButton } from "@/components/common/site-button";
import { useGetItems } from "@/lib/reactQuery/api";
import { defaultSections, defaultCollaborators } from "@/sample-data";
import { Section, SiteSections } from "@/types/section";
import { Collaborator } from "@/types/collaborator";
import { useIsFetching } from "@tanstack/react-query";
import { MdOutlineDesignServices } from "react-icons/md";
import { ChevronRight } from "lucide-react";

const CollaboratorsClient = () => {
  const isFetching = Boolean(useIsFetching());

  const { data: sections = defaultSections } = useGetItems<Section>("/section");

  const { data: collaborators = defaultCollaborators } =
    useGetItems<Collaborator>("/collaborator");

  // core collaborators are also used on the homepage
  const allCollaborators = collaborators?.filter((s) => !s.isCore || s.isCore);

  const collaboratorsCtaSection =
    sections?.find((s) => s.section === SiteSections.COLLABORATORS_CTA) ||
    ({} as Section);

  const collaboratorsHeroSection =
    sections?.find((s) => s.section === SiteSections.COLLABORATORS_HERO) ||
    ({} as Section);

  const [scs, shs] = [collaboratorsCtaSection, collaboratorsHeroSection];

  return (
    <div className="">
      <div className="flex flex-col gap-0">
        {/* hero */}
        <div className="w-screen h-[40vh] flex justify-center bg-primary/30 text-white overflow-hidden">
          <div className="w-full flex flex-col gap-12">
            <Hero
              images={shs?.images!}
              title={shs?.title}
              blurb={shs?.blurb}
              subTitle={shs?.subTitle}
              ctaLinks={shs?.links}
            />
          </div>
        </div>
        {/* hero */}

        {/* collaborators */}
        <div
          id="collaborators"
          className="flex justify-center bg-secondary py-16 text-primary overflow-hidden"
        >
          <div className="w-full flex flex-col items-center gap-12">
            <div className="container flex flex-col gap-2 px-4">
              <h2 className="text-4xl font-bold">{"Our Collaborators"}</h2>
              <div className="h-1 w-24 bg-primary"></div>
            </div>
            {/* collaborators list */}
            {!!allCollaborators?.length && (
              <>
                <div className="container min-h-64 w-full flex flex-col justify-center gap-8 bg-secondary">
                  {allCollaborators?.map((n, i) => {
                    return (
                      <div key={n.title + i} className="flex items-start gap-4">
                        <ChevronRight className="text-lg text-primary" />
                        <div className="flex flex-col gap-0">
                          <h5 className="text-xl text-primary font-semibold">
                            {n.title}
                          </h5>
                          <p className="text-secondary-alt">{n.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="w-full flex items-center justify-center bg-white py-16">
                  {/* collaborators images */}
                  <div className="container flex items-center gap-8 flex-wrap">
                    {allCollaborators?.map((n, i) => {
                      const image = n.image || "";
                      return (
                        <span key={image + i} className="">
                          {image && <img src={image} alt={n.title} />}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
            {!allCollaborators?.length && (
              <NoItemFound text="No Collaborators Found" />
            )}
          </div>
        </div>
        {/* collaborators */}

        {/* collaborators cta */}
        <div
          id="collaborators-cta"
          className="bg-secondary text-black/80 py-16 overflow-hidden"
        >
          {/* background icon / text */}
          <div className="relative">
            <div className="absolute -right-70 -top-50 opacity-10">
              <MdOutlineDesignServices className="text-[50rem]" />
            </div>
          </div>

          <div className="container flex flex-col gap-8 items-center px-4 mx-auto text-center">
            <h2 className="max-w-5xl text-primary text-6xl font-bold">
              {scs?.title}
            </h2>
            <p className="text-lg max-w-2xl">{scs?.content}</p>

            <SiteButton variant="slide" href={scs?.links?.[0]?.url || "#"}>
              {scs?.links?.[0]?.title}
            </SiteButton>
          </div>
        </div>
        {/* collaborators cta */}
      </div>
    </div>
  );
};

export default CollaboratorsClient;
