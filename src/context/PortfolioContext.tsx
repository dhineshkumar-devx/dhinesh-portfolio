import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  verifiedBlogPosts,
  verifiedCertifications,
  verifiedEducation,
  verifiedExperiences,
  verifiedProfile,
  verifiedProjects,
  verifiedSkillGroups,
  type BlogPostItem,
  type CertificationItem,
  type EducationItem,
  type ExperienceItem,
  type ProfileData,
  type ProjectItem,
  type SkillGroup,
} from "../../shared/verifiedData";

interface PortfolioState {
  profile: ProfileData;
  education: EducationItem[];
  skillGroups: SkillGroup[];
  projects: ProjectItem[];
  experiences: ExperienceItem[];
  certifications: CertificationItem[];
  blogPosts: BlogPostItem[];
  source: "verified-static" | "postgresql";
  loading: boolean;
  refreshPortfolio: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioState | undefined>(undefined);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Omit<PortfolioState, "refreshPortfolio">>({
    profile: verifiedProfile,
    education: verifiedEducation,
    skillGroups: verifiedSkillGroups,
    projects: verifiedProjects,
    experiences: verifiedExperiences,
    certifications: verifiedCertifications,
    blogPosts: verifiedBlogPosts,
    source: "verified-static",
    loading: false,
  });

  const refreshPortfolio = async () => {
    try {
      const response = await fetch("/api/portfolio");
      if (!response.ok) return;
      const data = (await response.json()) as Partial<PortfolioState>;
      setState((prev) => ({
        ...prev,
        profile: data.profile ?? prev.profile,
        education: data.education ?? prev.education,
        skillGroups: data.skillGroups ?? prev.skillGroups,
        projects: data.projects ?? prev.projects,
        experiences: data.experiences ?? prev.experiences,
        certifications: data.certifications ?? prev.certifications,
        blogPosts: data.blogPosts ?? prev.blogPosts,
        source: data.source ?? prev.source,
      }));
    } catch {
      // Static verified fallback remains active if API server is offline
    }
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const response = await fetch("/api/portfolio");
        if (!response.ok || !active) return;
        const data = (await response.json()) as Partial<PortfolioState>;
        if (!active) return;
        setState((prev) => ({
          ...prev,
          profile: data.profile ?? prev.profile,
          education: data.education ?? prev.education,
          skillGroups: data.skillGroups ?? prev.skillGroups,
          projects: data.projects ?? prev.projects,
          experiences: data.experiences ?? prev.experiences,
          certifications: data.certifications ?? prev.certifications,
          blogPosts: data.blogPosts ?? prev.blogPosts,
          source: data.source ?? prev.source,
        }));
      } catch {
        // Static verified fallback remains active if API server is offline
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <PortfolioContext.Provider value={{ ...state, refreshPortfolio }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
