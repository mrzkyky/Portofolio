import { CertificationItem } from "@/types";

/**
 * As per project rules:
 * "Initial state: Certification data has not yet been supplied or verified.
 *  Display a professional empty state.
 *  Do not generate fake credentials or certificate images."
 */
export const certifications: CertificationItem[] = [];

export const certificationNotice = {
  title: "Credentials In Preparation & Verification",
  description:
    "Official certifications, vendor accreditations, and formal training completions are currently being compiled and verified against official issuing authorities. Only verified credentials will be published.",
  expectedTracks: [
    "MikroTik Certified Network Associate (MTCNA) Study Track",
    "Linux Professional Institute / System Administration Track",
    "Networking & Optical Infrastructure Foundations",
  ],
};
