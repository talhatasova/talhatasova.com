import { Icons } from "@/components/icons";
import {
  Airflow, Aws, Dbt, Docker, Excel, Git, Jupyter, Pandas, Postgresql, PowerBi, Python, Terraform,
} from "@/components/ui/svgs/brands";
import { FileTextIcon, HomeIcon, NotebookIcon } from "lucide-react";
import type { SVGProps } from "react";

// Role filter on the home page. Ids are also the accepted ?utm_role= values.
export const ROLES = [
  { id: "data_analyst", label: "Data Analyst" },
  { id: "cloud_architect", label: "Cloud Architect" },
  { id: "software_developer", label: "Software Developer" },
] as const;
export type RoleId = (typeof ROLES)[number]["id"];

const DA: RoleId = "data_analyst";
const CA: RoleId = "cloud_architect";
const SD: RoleId = "software_developer";

type Icon = (props: SVGProps<SVGSVGElement>) => React.ReactElement;

export type Work = {
  company: string; title: string; start: string; end: string;
  mark: string; color: string; logoUrl?: string; href?: string;
  description: string; tags: string[]; roles: RoleId[];
};
export type Project = {
  title: string; description: string; tags: string[]; href: string; roles: RoleId[];
  live?: boolean;
  thumb: { glyph: string; from: string; to: string; fg?: string } | { image: string };
};
export type Skill = { name: string; icon: Icon; roles: RoleId[] };
export type School = {
  school: string; degree: string; start: string; end: string;
  mark: string; color: string; logoUrl?: string;
  courses: { name: string; roles: RoleId[] }[];
};
export type Certification = { name: string; issuer: string; year: string; mark: string; color: string; logoUrl?: string };

// Typed list helper: full type checking without narrowing away optional fields.
const list = <T,>(items: T[]) => items;

// Content is placeholder until real data is filled in (see docs/design/home-spec.md).
export const DATA = {
  name: "Talha Tasova",
  initials: "TT",
  url: "https://talhatasova.com",
  headline: "[Role, e.g. Data Analyst]",
  description: "[One-line positioning: role + what you are good at.]",
  summary: "[Two sentences about you: what you do and what you are looking for.]",
  location: "Munich",
  country: "Germany",
  languages: "TR / EN / DE",
  availability: "Open to roles · hybrid or remote",
  avatarUrl: "",
  cvPdf: "", // e.g. "/cv.pdf" once the file is in public/
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog/", icon: NotebookIcon, label: "Blog" },
    { href: "/cv/", icon: FileTextIcon, label: "CV" },
  ],
  contact: {
    email: "hello@talhatasova.com",
    social: {
      GitHub: { name: "GitHub", url: "https://github.com/talhatasova", icon: Icons.github, navbar: true },
      LinkedIn: { name: "LinkedIn", url: "https://www.linkedin.com/in/[handle]", icon: Icons.linkedin, navbar: true },
      Email: { name: "Email", url: "mailto:hello@talhatasova.com", icon: Icons.email, navbar: true },
    },
  },

  work: list<Work>([
    { company: "[Company A]", title: "[Data Analyst]", start: "2024", end: "now", mark: "AC", color: "#1F3A5F", roles: [DA, SD], tags: ["SQL", "Python", "Power BI"], description: "[Built Power BI dashboards used weekly by 40+ people; automated a monthly report in Python, saving ~6 hours a month.]" },
    { company: "[Company B]", title: "[BI Working Student]", start: "2023", end: "2024", mark: "BC", color: "#0F766E", roles: [DA], tags: ["Power BI", "Excel"], description: "[Owned the sales KPI model and cut report refresh time from hours to minutes.]" },
    { company: "[Company C]", title: "[Software Engineering Intern]", start: "2023", end: "2023", mark: "CC", color: "#B45309", roles: [SD, CA], tags: ["Python", "Docker", "AWS"], description: "[Moved three nightly batch jobs to containers and added tests to the CI pipeline.]" },
    { company: "[Company D]", title: "[Cloud Intern]", start: "2022", end: "2022", mark: "DC", color: "#7C3AED", roles: [CA], tags: ["AWS", "Terraform"], description: "[Wrote Terraform modules for dev environments and set up cost alerts.]" },
    { company: "[Company E]", title: "[Business Analyst Intern]", start: "2021", end: "2021", mark: "EC", color: "#BE185D", roles: [DA], tags: ["Excel", "SQL"], description: "[Analysed customer churn and presented findings to the sales team.]" },
  ]),

  projects: list<Project>([
    { title: "talhatasova.com", href: "https://github.com/talhatasova/talhatasova.com", live: true, roles: [CA, SD], tags: ["Terraform", "Lambda"], thumb: { glyph: "AWS", from: "#1F3A5F", to: "#2F5E93" }, description: "Cloud Resume Challenge: S3, CloudFront, Lambda, DynamoDB, CI/CD with GitHub Actions." },
    { title: "[Sales KPI dashboard]", href: "#", roles: [DA], tags: ["Power BI", "DAX"], thumb: { glyph: "BI", from: "#F2C811", to: "#E89B0C", fg: "#3B2F00" }, description: "[Which regions miss target and why, refreshed daily.]" },
    { title: "[Churn analysis]", href: "#", roles: [DA], tags: ["pandas", "scikit-learn"], thumb: { glyph: "PY", from: "#3776AB", to: "#5A9BD5" }, description: "[Who is likely to churn next quarter, with the drivers.]" },
    { title: "[Warehouse model]", href: "#", roles: [DA, SD], tags: ["dbt", "SQL"], thumb: { glyph: "dbt", from: "#FF694B", to: "#E04E39" }, description: "[Staging → marts model with tests and docs.]" },
    { title: "[ETL pipeline]", href: "#", roles: [SD, DA], tags: ["Airflow", "Docker"], thumb: { glyph: "ETL", from: "#0F766E", to: "#14B8A6" }, description: "[Daily ingestion from a public API into PostgreSQL.]" },
    { title: "[Serverless data API]", href: "#", roles: [CA, SD], tags: ["API Gateway", "Lambda"], thumb: { glyph: "λ", from: "#7C3AED", to: "#A78BFA" }, description: "[Read-only API over a curated dataset, deployed by CI.]" },
    { title: "[AWS cost monitor]", href: "#", roles: [CA], tags: ["CloudWatch", "Budgets"], thumb: { glyph: "$", from: "#232F3E", to: "#3F4B5B", fg: "#FF9900" }, description: "[Alerts and a weekly digest of spend per service.]" },
    { title: "[A/B test toolkit]", href: "#", roles: [DA], tags: ["Python", "statistics"], thumb: { glyph: "A/B", from: "#BE185D", to: "#F472B6" }, description: "[Sample size and significance checks in one notebook.]" },
  ]),

  skills: list<Skill>([
    { name: "SQL", icon: Postgresql, roles: [DA, CA, SD] },
    { name: "Python", icon: Python, roles: [DA, CA, SD] },
    { name: "pandas", icon: Pandas, roles: [DA, SD] },
    { name: "Power BI", icon: PowerBi, roles: [DA] },
    { name: "Excel", icon: Excel, roles: [DA] },
    { name: "dbt", icon: Dbt, roles: [DA, SD] },
    { name: "Airflow", icon: Airflow, roles: [SD, DA] },
    { name: "AWS", icon: Aws, roles: [CA, SD] },
    { name: "Terraform", icon: Terraform, roles: [CA] },
    { name: "Docker", icon: Docker, roles: [CA, SD] },
    { name: "Git", icon: Git, roles: [DA, CA, SD] },
    { name: "Jupyter", icon: Jupyter, roles: [DA] },
  ]),

  education: list<School>([
    {
      school: "[University]", degree: "[M.Sc. Data Science]", start: "2022", end: "2024", mark: "TU", color: "#7C2D12",
      courses: [
        { name: "Machine Learning", roles: [DA, SD] },
        { name: "Statistical Inference", roles: [DA] },
        { name: "Database Systems", roles: [SD, DA] },
        { name: "Distributed Systems", roles: [SD, CA] },
        { name: "Cloud Computing", roles: [CA] },
      ],
    },
    {
      school: "[University]", degree: "[B.Sc. Industrial Eng.]", start: "2017", end: "2022", mark: "IU", color: "#1D4ED8",
      courses: [
        { name: "Operations Research", roles: [DA] },
        { name: "Probability & Statistics", roles: [DA] },
        { name: "Programming", roles: [SD, CA] },
        { name: "Computer Networks", roles: [CA] },
      ],
    },
  ]),

  certifications: list<Certification>([
    { name: "[AWS Certified Cloud Practitioner]", issuer: "Amazon Web Services", year: "2026", mark: "AWS", color: "#232F3E" },
  ]),
};
