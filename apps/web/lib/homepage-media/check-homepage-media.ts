import fs from "node:fs";
import path from "node:path";

import { workExperiences } from "@/lib/constants/experience";
import {
  HOMEPAGE_MEDIA_BUDGETS,
  HOMEPAGE_MEDIA_EXTENSIONS,
} from "@/lib/constants/homepage-media-budgets";
import type { HomepageMediaRule } from "@/lib/constants/homepage-media-budgets";
import { PROJECTS } from "@/lib/constants/projects";
import type { Experience, Project } from "@/lib/types";

interface HomepageMediaIssue {
  actualBytes?: number;
  field: string;
  itemId: string;
  limitBytes?: number;
  message: string;
  path?: string;
}

const formatSize = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;

export const auditHomepageMedia = ({
  experiences = workExperiences,
  projects = PROJECTS,
  publicDir,
}: {
  experiences?: Experience[];
  publicDir: string;
  projects?: Project[];
}) => {
  const issues: HomepageMediaIssue[] = [];
  const check = (
    itemId: string,
    field: string,
    asset: string | undefined,
    rule: HomepageMediaRule
  ) => {
    if (!asset) {
      return;
    }
    const reference = { field, itemId, path: asset };
    const lower = asset.toLowerCase();
    if (lower.endsWith(HOMEPAGE_MEDIA_EXTENSIONS.gif)) {
      issues.push({
        ...reference,
        message: `${field} uses GIF media, which is disallowed on homepage`,
      });
    }
    if (lower.endsWith(HOMEPAGE_MEDIA_EXTENSIONS.fullDemoVideo)) {
      issues.push({
        ...reference,
        message: `${field} points at full demo video instead of preview media`,
      });
    }

    const file = fs.statSync(path.join(publicDir, asset), {
      throwIfNoEntry: false,
    });
    if (!file?.isFile()) {
      issues.push({ ...reference, message: `${field} points at missing file` });
    } else if (file.size > rule.bytes) {
      issues.push({
        ...reference,
        actualBytes: file.size,
        limitBytes: rule.bytes,
        message: `${field} exceeds ${rule.label} budget (${formatSize(file.size)} > ${formatSize(rule.bytes)})`,
      });
    }
  };

  const { projects: projectBudget, experiences: experienceBudget } =
    HOMEPAGE_MEDIA_BUDGETS;
  for (const project of projects) {
    if (
      project.preview_video &&
      !project.preview_video
        .toLowerCase()
        .endsWith(HOMEPAGE_MEDIA_EXTENSIONS.previewVideo)
    ) {
      issues.push({
        field: "preview_video",
        itemId: project.id,
        message: "preview_video must point at preview.mp4",
        path: project.preview_video,
      });
    }
    check(
      project.id,
      "hero_image",
      project.hero_image,
      projectBudget.heroImage
    );
    check(
      project.id,
      "preview_poster",
      project.preview_poster,
      projectBudget.previewPoster
    );
    check(
      project.id,
      "preview_video",
      project.preview_video,
      projectBudget.previewVideo
    );
    if (
      project.video_overview
        ?.toLowerCase()
        .endsWith(HOMEPAGE_MEDIA_EXTENSIONS.gif)
    ) {
      issues.push({
        field: "video_overview",
        itemId: project.id,
        message: "video_overview must not be a GIF",
        path: project.video_overview,
      });
    }
  }
  for (const item of experiences) {
    check(item.name, "icon", item.icon, experienceBudget.image);
    check(
      item.name,
      "preview_video",
      item.preview_video,
      experienceBudget.previewVideo
    );
    check(
      item.name,
      "preview_poster",
      item.preview_poster,
      experienceBudget.poster
    );
  }
  return { issues };
};
