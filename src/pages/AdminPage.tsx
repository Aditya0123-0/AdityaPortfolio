import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  FolderKanban,
  FileText,
  LayoutDashboard,
  MessageSquareText,
  PencilLine,
  Plus,
  Save,
  ShieldCheck,
  Star,
  Trash2,
  Users,
  Settings,
  LogOut,
  Loader2
} from "lucide-react";
import { Navigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAuth } from "../context/AuthContext";
import { useContent } from "../context/ContentContext";
import { initialSnapshot } from "../data/site";
import type { BlogInput, ProjectInput, SiteSettings, TestimonialInput } from "../types/content";
import { Badge, Button, Card, Container, Input, Select, SectionTitle, Textarea } from "../components/ui";
import { Seo } from "../components/seo/Seo";

type AdminTab = "overview" | "projects" | "blogs" | "testimonials" | "leads" | "settings";

interface ProjectEditorValues extends Omit<ProjectInput, "results" | "technologies" | "metrics"> {
  results: string;
  technologies: string;
  metrics: string;
}

interface BlogEditorValues extends Omit<BlogInput, "tags"> {
  tags: string;
}

const emptyProjectEditorValues: ProjectEditorValues = {
  slug: "",
  title: "",
  category: "Business Websites",
  summary: "",
  description: "",
  challenge: "",
  solution: "",
  results: "",
  technologies: "",
  imageUrl: "",
  liveUrl: "",
  githubUrl: "",
  client: "",
  year: new Date().getFullYear().toString(),
  featured: false,
  status: "draft",
  metrics: ""
};

const emptyBlogEditorValues: BlogEditorValues = {
  slug: "",
  title: "",
  category: "React",
  excerpt: "",
  coverImage: "",
  publishedAt: new Date().toISOString().slice(0, 10),
  readingTime: "5 min read",
  content: "",
  author: "Aditya Wadkar",
  featured: false,
  status: "draft",
  seoTitle: "",
  seoDescription: "",
  tags: ""
};

function projectToEditor(project: ProjectInput): ProjectEditorValues {
  return {
    ...project,
    results: Array.isArray(project.results) ? project.results.join("\n") : String(project.results ?? ""),
    technologies: Array.isArray(project.technologies) ? project.technologies.join("\n") : String(project.technologies ?? ""),
    metrics: Array.isArray(project.metrics)
      ? project.metrics.map((metric) => `${metric.label}: ${metric.value}`).join("\n")
      : String(project.metrics ?? "")
  };
}

function blogToEditor(blog: BlogInput): BlogEditorValues {
  return {
    ...blog,
    tags: Array.isArray(blog.tags) ? blog.tags.join("\n") : String(blog.tags ?? "")
  };
}

const statusOptions = [
  { label: "Draft", value: "draft" },
  { label: "Published", value: "published" },
  { label: "Archived", value: "archived" }
];

const leadStatusOptions = [
  { label: "New", value: "new" },
  { label: "Contacted", value: "contacted" },
  { label: "Qualified", value: "qualified" },
  { label: "Won", value: "won" },
  { label: "Closed", value: "closed" }
];

function splitLines(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitMetrics(value: string) {
  return splitLines(value).map((line) => {
    const [label, metricValue] = line.split(":");
    return {
      label: (label ?? "").trim(),
      value: (metricValue ?? "").trim()
    };
  });
}

export function AdminPage() {
  const { user, loading, mode, signOut } = useAuth();
  const { content, updateSettings, saveProject, deleteProject, saveBlog, deleteBlog, saveTestimonial, deleteTestimonial, updateLeadStatus } = useContent();
  const [tab, setTab] = useState<AdminTab>("overview");

  if (loading) {
    return (
      <Container className="grid min-h-screen place-items-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-brand-400" />
      </Container>
    );
  }

  if (!user && mode !== "preview") {
    return <Navigate to="/admin/login" replace />;
  }

  const data = content ?? initialSnapshot;

  return (
    <>
      <Seo title="Admin Dashboard" description="Manage projects, blogs, testimonials, leads, and site settings." noIndex />
      <div className="min-h-screen">
        <Container className="py-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <Link to="/" className="inline-flex items-center gap-2 text-sm text-text-secondary transition hover:text-white">
                <ArrowLeft className="h-4 w-4" />
                Back to site
              </Link>
              <div className="flex items-center gap-3">
                <Badge>
                  <ShieldCheck className="mr-2 h-3.5 w-3.5" />
                  Admin dashboard
                </Badge>
                {mode === "preview" ? <Badge>Preview mode</Badge> : null}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge>{user?.email ?? "Admin"}</Badge>
              <Button type="button" variant="secondary" onClick={() => void signOut()}>
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            </div>
          </div>

          <SectionTitle
            eyebrow="Content control"
            title="Manage the public site from one place."
            description="Projects, blogs, testimonials, leads, and settings all live in the same workflow so the public site stays aligned with the dashboard."
          />

          <div className="mt-10 grid gap-8 xl:grid-cols-[280px,1fr]">
            <aside className="space-y-3">
              {[
                ["overview", "Overview", LayoutDashboard],
                ["projects", "Projects", FolderKanban],
                ["blogs", "Blogs", FileText],
                ["testimonials", "Testimonials", Star],
                ["leads", "Leads", Users],
                ["settings", "Settings", Settings]
              ].map(([value, label, Icon]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTab(value as AdminTab)}
                  className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-4 text-left transition ${
                    tab === value
                      ? "border-brand-400/40 bg-brand-500/15 text-white"
                      : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4 text-brand-400" />
                  <span className="font-medium">{label}</span>
                </button>
              ))}
            </aside>

            <main className="space-y-8">
              {tab === "overview" ? <OverviewPanel data={data} /> : null}
              {tab === "projects" ? (
                <ProjectsPanel projects={data.projects} onSave={saveProject} onDelete={deleteProject} />
              ) : null}
              {tab === "blogs" ? <BlogsPanel blogs={data.blogs} onSave={saveBlog} onDelete={deleteBlog} /> : null}
              {tab === "testimonials" ? (
                <TestimonialsPanel testimonials={data.testimonials} onSave={saveTestimonial} onDelete={deleteTestimonial} />
              ) : null}
              {tab === "leads" ? <LeadsPanel leads={data.leads} onStatusChange={updateLeadStatus} /> : null}
              {tab === "settings" ? <SettingsPanel settings={data.settings} onSave={updateSettings} /> : null}
            </main>
          </div>
        </Container>
      </div>
    </>
  );
}

function OverviewPanel({ data }: { data: typeof initialSnapshot }) {
  const cards = [
    ["Projects", String(data.projects.length)],
    ["Blogs", String(data.blogs.length)],
    ["Testimonials", String(data.testimonials.length)],
    ["Leads", String(data.leads.length)]
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {cards.map(([label, value]) => (
        <Card key={label}>
          <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">{label}</p>
          <p className="mt-3 font-display text-3xl font-semibold text-white">{value}</p>
        </Card>
      ))}
    </div>
  );
}

function ProjectsPanel({
  projects,
  onSave,
  onDelete
}: {
  projects: typeof initialSnapshot.projects;
  onSave: (project: ProjectInput) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(projects[0]?.id ?? null);
  const selected = projects.find((project) => project.id === selectedId) ?? null;
  const { register, handleSubmit, reset } = useForm<ProjectEditorValues>({
    defaultValues: selected ? projectToEditor(selected) : emptyProjectEditorValues
  });

  useEffect(() => {
    reset(selected ? projectToEditor(selected) : emptyProjectEditorValues);
  }, [reset, selected]);

  async function onSubmit(formData: ProjectEditorValues) {
    await onSave({
      ...formData,
      results: splitLines(formData.results),
      technologies: splitLines(formData.technologies),
      metrics: splitMetrics(formData.metrics)
    });
    setSelectedId(null);
  }

  return (
    <Card className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">Projects</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white">Manage portfolio case studies</h2>
        </div>
        <Button type="button" variant="secondary" onClick={() => setSelectedId(null)}>
          <Plus className="h-4 w-4" />
          New project
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.38fr,0.62fr]">
        <div className="space-y-3">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedId(project.id)}
              className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                selectedId === project.id
                  ? "border-brand-400/40 bg-brand-500/15 text-white"
                  : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              <p className="font-medium">{project.title}</p>
              <p className="mt-1 text-xs text-text-secondary">{project.category}</p>
            </button>
          ))}
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("title", { required: true })} placeholder="Project title" />
            <Input {...register("slug", { required: true })} placeholder="project-slug" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("category")} placeholder="Category" />
            <Input {...register("client")} placeholder="Client" />
          </div>
          <Textarea {...register("summary")} rows={3} placeholder="Summary" />
          <Textarea {...register("description")} rows={4} placeholder="Description" />
          <Textarea {...register("challenge")} rows={3} placeholder="Challenge" />
          <Textarea {...register("solution")} rows={3} placeholder="Solution" />
          <Textarea {...register("results")} rows={3} placeholder="Results, one per line" />
          <Textarea {...register("technologies")} rows={3} placeholder="Technologies, one per line" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("imageUrl")} placeholder="Image URL" />
            <Input {...register("liveUrl")} placeholder="Live URL" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("githubUrl")} placeholder="GitHub URL" />
            <Input {...register("year")} placeholder="Year" />
          </div>
          <Textarea {...register("metrics")} rows={3} placeholder="Metrics as label:value per line" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select {...register("status")} options={statusOptions} />
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-secondary">
              <span>Featured</span>
              <input type="checkbox" {...register("featured")} />
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              <Save className="h-4 w-4" />
              Save project
            </Button>
            {selected ? (
              <Button type="button" variant="secondary" onClick={() => void onDelete(selected.id)}>
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            ) : null}
          </div>
        </form>
      </div>
    </Card>
  );
}

function BlogsPanel({
  blogs,
  onSave,
  onDelete
}: {
  blogs: typeof initialSnapshot.blogs;
  onSave: (blog: BlogInput) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(blogs[0]?.id ?? null);
  const selected = blogs.find((blog) => blog.id === selectedId) ?? null;
  const { register, handleSubmit, reset } = useForm<BlogEditorValues>({
    defaultValues: selected ? blogToEditor(selected) : emptyBlogEditorValues
  });

  useEffect(() => {
    reset(selected ? blogToEditor(selected) : emptyBlogEditorValues);
  }, [reset, selected]);

  async function onSubmit(formData: BlogEditorValues) {
    await onSave({
      ...formData,
      tags: splitLines(formData.tags)
    });
    setSelectedId(null);
  }

  return (
    <Card className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">Blogs</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white">Manage articles and SEO copy</h2>
        </div>
        <Button type="button" variant="secondary" onClick={() => setSelectedId(null)}>
          <Plus className="h-4 w-4" />
          New post
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.38fr,0.62fr]">
        <div className="space-y-3">
          {blogs.map((blog) => (
            <button
              key={blog.id}
              type="button"
              onClick={() => setSelectedId(blog.id)}
              className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                selectedId === blog.id
                  ? "border-brand-400/40 bg-brand-500/15 text-white"
                  : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              <p className="font-medium">{blog.title}</p>
              <p className="mt-1 text-xs text-text-secondary">{blog.category}</p>
            </button>
          ))}
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("title", { required: true })} placeholder="Post title" />
            <Input {...register("slug", { required: true })} placeholder="post-slug" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("category")} placeholder="Category" />
            <Input {...register("author")} placeholder="Author" />
          </div>
          <Textarea {...register("excerpt")} rows={3} placeholder="Excerpt" />
          <Input {...register("coverImage")} placeholder="Cover image URL" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("publishedAt")} type="date" />
            <Input {...register("readingTime")} placeholder="Reading time" />
          </div>
          <Textarea {...register("content")} rows={8} placeholder="Markdown-style content" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("seoTitle")} placeholder="SEO title" />
            <Input {...register("seoDescription")} placeholder="SEO description" />
          </div>
          <Textarea {...register("tags")} rows={3} placeholder="Tags, one per line" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Select {...register("status")} options={statusOptions} />
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-secondary">
              <span>Featured</span>
              <input type="checkbox" {...register("featured")} />
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              <Save className="h-4 w-4" />
              Save post
            </Button>
            {selected ? (
              <Button type="button" variant="secondary" onClick={() => void onDelete(selected.id)}>
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            ) : null}
          </div>
        </form>
      </div>
    </Card>
  );
}

function TestimonialsPanel({
  testimonials,
  onSave,
  onDelete
}: {
  testimonials: typeof initialSnapshot.testimonials;
  onSave: (testimonial: TestimonialInput) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(testimonials[0]?.id ?? null);
  const selected = testimonials.find((testimonial) => testimonial.id === selectedId) ?? null;
  const { register, handleSubmit, reset } = useForm<TestimonialInput>({
    defaultValues: selected ?? {
      name: "",
      role: "",
      company: "",
      rating: 5,
      message: "",
      avatarUrl: "",
      featured: false,
      approved: false
    }
  });

  useEffect(() => {
    reset(
      selected ?? {
        name: "",
        role: "",
        company: "",
        rating: 5,
        message: "",
        avatarUrl: "",
        featured: false,
        approved: false
      }
    );
  }, [reset, selected]);

  async function onSubmit(formData: TestimonialInput) {
    await onSave(formData);
    setSelectedId(null);
  }

  return (
    <Card className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">Testimonials</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-white">Moderate social proof</h2>
        </div>
        <Button type="button" variant="secondary" onClick={() => setSelectedId(null)}>
          <Plus className="h-4 w-4" />
          New testimonial
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.38fr,0.62fr]">
        <div className="space-y-3">
          {testimonials.map((testimonial) => (
            <button
              key={testimonial.id}
              type="button"
              onClick={() => setSelectedId(testimonial.id)}
              className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                selectedId === testimonial.id
                  ? "border-brand-400/40 bg-brand-500/15 text-white"
                  : "border-white/10 bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              <p className="font-medium">{testimonial.name}</p>
              <p className="mt-1 text-xs text-text-secondary">{testimonial.company}</p>
            </button>
          ))}
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("name", { required: true })} placeholder="Name" />
            <Input {...register("company")} placeholder="Company" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input {...register("role")} placeholder="Role" />
            <Input {...register("rating", { valueAsNumber: true })} type="number" min={1} max={5} placeholder="Rating" />
          </div>
          <Textarea {...register("message")} rows={5} placeholder="Testimonial message" />
          <Input {...register("avatarUrl")} placeholder="Avatar URL" />
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-secondary">
              <span>Featured</span>
              <input type="checkbox" {...register("featured")} />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-text-secondary">
              <span>Approved</span>
              <input type="checkbox" {...register("approved")} />
            </label>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button type="submit">
              <Save className="h-4 w-4" />
              Save testimonial
            </Button>
            {selected ? (
              <Button type="button" variant="secondary" onClick={() => void onDelete(selected.id)}>
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            ) : null}
          </div>
        </form>
      </div>
    </Card>
  );
}

function LeadsPanel({
  leads,
  onStatusChange
}: {
  leads: typeof initialSnapshot.leads;
  onStatusChange: (id: string, status: "new" | "contacted" | "qualified" | "won" | "closed") => Promise<void>;
}) {
  return (
    <Card className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">Leads</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-white">Track incoming enquiries</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-text-secondary">
            <tr>
              <th className="py-3 pr-4">Name</th>
              <th className="py-3 pr-4">Service</th>
              <th className="py-3 pr-4">Budget</th>
              <th className="py-3 pr-4">Status</th>
              <th className="py-3 pr-4">Created</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} className="border-t border-white/10">
                <td className="py-4 pr-4 align-top">
                  <p className="font-medium text-white">{lead.name}</p>
                  <p className="text-xs text-text-secondary">{lead.email}</p>
                </td>
                <td className="py-4 pr-4 align-top text-text-secondary">{lead.service}</td>
                <td className="py-4 pr-4 align-top text-text-secondary">{lead.budget}</td>
                <td className="py-4 pr-4 align-top">
                  <Select
                    value={lead.status}
                    options={leadStatusOptions}
                    onChange={(event) => void onStatusChange(lead.id, event.target.value as any)}
                    className="min-w-[150px]"
                  />
                </td>
                <td className="py-4 pr-4 align-top text-text-secondary">{new Date(lead.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function SettingsPanel({
  settings,
  onSave
}: {
  settings: SiteSettings;
  onSave: (settings: SiteSettings) => Promise<void>;
}) {
  const { register, handleSubmit, reset } = useForm<SiteSettings>({ defaultValues: settings });

  useEffect(() => {
    reset(settings);
  }, [reset, settings]);

  return (
    <Card className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-text-secondary">Settings</p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-white">Site-wide content and links</h2>
      </div>
      <form className="grid gap-4" onSubmit={handleSubmit((formData) => onSave(formData))}>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input {...register("siteName")} placeholder="Site name" />
          <Input {...register("siteTitle")} placeholder="Site title" />
        </div>
        <Textarea {...register("siteDescription")} rows={3} placeholder="Site description" />
        <Textarea {...register("headline")} rows={2} placeholder="Hero headline" />
        <Textarea {...register("subheadline")} rows={3} placeholder="Hero subheadline" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input {...register("introBadge")} placeholder="Intro badge" />
          <Input {...register("availability")} placeholder="Availability" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input {...register("whatsappNumber")} placeholder="WhatsApp number" />
          <Input {...register("whatsappMessage")} placeholder="WhatsApp message" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input {...register("email")} placeholder="Email" />
          <Input {...register("location")} placeholder="Location" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input {...register("resumeUrl")} placeholder="Resume URL" />
          <Input {...register("calComUrl")} placeholder="Cal.com URL" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input {...register("linkedinUrl")} placeholder="LinkedIn URL" />
          <Input {...register("githubUrl")} placeholder="GitHub URL" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input {...register("heroPortraitUrl")} placeholder="Hero image URL" />
          <Input {...register("ogImageUrl")} placeholder="OG image URL" />
        </div>
        <Input {...register("servicesCta")} placeholder="Services CTA" />
        <Button type="submit">
          <Save className="h-4 w-4" />
          Save settings
        </Button>
      </form>
    </Card>
  );
}
