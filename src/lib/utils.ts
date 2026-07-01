export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).format(date);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function whatsappUrl(number: string, message: string) {
  const digits = number.replace(/[^0-9]/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}

export function formatReadingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function splitIntoSections(content: string) {
  const lines = content.split(/\r?\n/);
  const sections: Array<{ heading?: string; paragraphs: string[] }> = [];
  let current = { heading: undefined as string | undefined, paragraphs: [] as string[] };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (current.paragraphs.length || current.heading) {
        sections.push(current);
        current = { heading: undefined, paragraphs: [] };
      }
      continue;
    }

    if (line.startsWith("## ")) {
      if (current.paragraphs.length || current.heading) {
        sections.push(current);
      }
      current = { heading: line.replace(/^##\s+/, ""), paragraphs: [] };
      continue;
    }

    if (line.startsWith("### ")) {
      if (current.paragraphs.length || current.heading) {
        sections.push(current);
      }
      current = { heading: line.replace(/^###\s+/, ""), paragraphs: [] };
      continue;
    }

    current.paragraphs.push(line);
  }

  if (current.paragraphs.length || current.heading) {
    sections.push(current);
  }

  return sections;
}
