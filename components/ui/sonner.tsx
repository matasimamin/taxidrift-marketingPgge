import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type ToastIntent = "default" | "success" | "error";

type ToastPayload = {
  title: string;
  description?: string;
  intent?: ToastIntent;
};

type ToastHandler = (payload: ToastPayload) => void;

const listeners = new Set<ToastHandler>();

export const toast: ToastHandler = (payload) => {
  listeners.forEach((listener) => listener(payload));
  if (listeners.size === 0 && typeof window !== "undefined") {
    console.info(`[toast:${payload.intent ?? "default"}]`, payload.title, payload.description);
  }
};

type ToasterProps = {
  duration?: number;
};

const useDocumentTheme = () => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    const resolveTheme = () => (root.classList.contains("dark") ? "dark" : "light");

    setTheme(resolveTheme());

    const observer = new MutationObserver(() => {
      setTheme(resolveTheme());
    });

    observer.observe(root, { attributes: true, attributeFilter: ["class"] });

    return () => observer.disconnect();
  }, []);

  return theme;
};

export const Toaster = ({ duration = 4000 }: ToasterProps) => {
  const [queue, setQueue] = useState<ToastPayload[]>([]);
  const theme = useDocumentTheme();

  useEffect(() => {
    const handler: ToastHandler = (payload) => {
      setQueue((current) => [...current, payload]);
      setTimeout(() => {
        setQueue((current) => current.slice(1));
      }, duration);
    };

    listeners.add(handler);
    return () => {
      listeners.delete(handler);
    };
  }, [duration]);

  if (queue.length === 0) return null;

  return (
    <div className="fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4">
      {queue.map((item, index) => (
        <div
          key={`${item.title}-${index}`}
          className={cn(
            "w-full max-w-sm rounded-lg border px-4 py-3 shadow-lg transition",
            theme === "dark" ? "bg-card text-card-foreground" : "bg-white text-foreground",
          )}
        >
          <p className="text-sm font-semibold">{item.title}</p>
          {item.description ? <p className="text-xs text-muted-foreground">{item.description}</p> : null}
        </div>
      ))}
    </div>
  );
};
